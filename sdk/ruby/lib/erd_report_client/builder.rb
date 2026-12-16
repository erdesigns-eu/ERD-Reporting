# frozen_string_literal: true

# The typed report builder.
#
# Builder.define_report takes pages built with Builder::Page.of, bands with Builder::Band.<kind>
# and elements with Builder::El.<kind>. The result's #template is the document a render request
# carries. Every vocabulary, schema entry, draft and helper comes from ./builder/generated, which
# is written from the template SSoT; the other files here are the hand-written layer.
require_relative 'builder/freezer'
require_relative 'builder/identifier_scope'
require_relative 'builder/units'
require_relative 'builder/generated/vocabularies'
require_relative 'builder/generated/schema'
require_relative 'builder/draft'
require_relative 'builder/wire'
require_relative 'builder/generated/drafts'
require_relative 'builder/generated/tables'
require_relative 'builder/generated/pagesize'
require_relative 'builder/pages'
require_relative 'builder/built_report'
require_relative 'builder/report'
