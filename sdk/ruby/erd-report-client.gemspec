require_relative "lib/erd_report_client/constants"

Gem::Specification.new do |spec|
  spec.name = "erd-report-client"
  spec.version = ERDesigns::ReportClient::VERSION
  spec.summary = "ERD Report Cloud, container and local renderer client"
  spec.description = "One client for ERD Report Cloud, the report-server container and the local erd-report-render binary."
  spec.authors = ["ERDesigns"]
  spec.homepage = "https://github.com/erdesigns-eu/erd-report-sdk"
  spec.license = "Apache-2.0"
  spec.required_ruby_version = ">= 2.6"
  spec.files = Dir["lib/**/*.rb", "README.md", "LICENSE"]
  spec.require_paths = ["lib"]
  spec.add_development_dependency "webrick", ">= 1.7"
  spec.metadata = {
    "source_code_uri" => "https://github.com/erdesigns-eu/erd-report-sdk",
    "changelog_uri" => "https://github.com/erdesigns-eu/erd-report-sdk/blob/main/clients/README.md",
    "rubygems_mfa_required" => "true",
  }
end
