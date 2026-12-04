#!/usr/bin/env ruby
# frozen_string_literal: true

# Turns a "New bookmark" form (.github/ISSUE_TEMPLATE/bookmark.yml) into a file
# in _bookmarks/. Run by .github/workflows/bookmark.yml; it can also be run by
# hand with the form text on stdin:
#
#   ruby tools/bookmark-from-issue.rb 2026-12-04 < form.md
#
# Prints the path of the file it wrote. Writes nothing and exits 1 if a field
# is missing. The checker then decides whether the entry is good enough to
# publish.

require 'yaml'

ROOT = File.expand_path('..', __dir__)
added = ARGV[0].to_s
abort 'Give the date as YYYY-MM-DD.' unless added.match?(/\A\d{4}-\d{2}-\d{2}\z/)

# GitHub writes each field as "### Label" followed by the answer.
fields = {}
$stdin.read.to_s.split(/^### /).each do |block|
  label, _, value = block.partition("\n")
  value = value.strip
  fields[label.strip] = value unless label.strip.empty? || value == '_No response_'
end

wanted = { 'Title' => 'title', 'Link' => 'link', 'Type' => 'type', 'Topics' => 'topics',
           'Why it matters' => 'why', 'Key takeaway' => 'takeaway', 'Source' => 'source' }
missing = wanted.keys.reject { |k| fields[k] && !fields[k].empty? }
abort "Missing: #{missing.join(', ')}" unless missing.empty?

one_line = ->(text) { text.gsub(/\s*\n\s*/, ' ').strip }
entry = {
  'title' => one_line.(fields['Title']),
  'type' => fields['Type'].strip,
  'topicTags' => fields['Topics'].split(',').map(&:strip).reject(&:empty?),
  'whyItMatters' => one_line.(fields['Why it matters']),
  'keyTakeaway' => one_line.(fields['Key takeaway']),
  'link' => fields['Link'].strip,
  'addedDate' => added,
  'source' => one_line.(fields['Source'])
}

slug = entry['title'].downcase.gsub(/[^a-z0-9]+/, '-').gsub(/\A-|-\z/, '')[0, 60].sub(/-\z/, '')
slug = 'bookmark' if slug.empty?
path = File.join(ROOT, '_bookmarks', "#{slug}.md")
n = 2
while File.exist?(path)
  path = File.join(ROOT, '_bookmarks', "#{slug}-#{n}.md")
  n += 1
end

File.write(path, "#{YAML.dump(entry)}---\n")
puts path.sub("#{ROOT}/", '')
