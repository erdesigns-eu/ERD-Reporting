module ERDesigns
  module ReportClient
    VERSION = '1.3.0'

    # Every output format the engine renders.
    FORMATS = %w[pdf docx xlsx html peppol facturx iso20022 csv tsv json png jpeg webp zpl tspl epl2 cpcl dymo escpos].freeze
  end
end
