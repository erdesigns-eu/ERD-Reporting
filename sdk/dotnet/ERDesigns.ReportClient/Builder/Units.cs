namespace ERDesigns.ReportClient.Builder;

/// <summary>Length units, converted to points: the template's unit.</summary>
public static class Units
{
    private const double PointsPerInch = 72;
    private const double PointsPerMillimetre = PointsPerInch / 25.4;

    /// <summary>Millimetres to points, rounded to a thousandth of a point (halves round up, as in the other SDKs).</summary>
    /// <param name="millimetres">Length in millimetres.</param>
    /// <returns>Length in points.</returns>
    public static double Mm(double millimetres) => Math.Floor((millimetres * PointsPerMillimetre * 1000) + 0.5) / 1000;

    /// <summary>Inches to points.</summary>
    /// <param name="inches">Length in inches.</param>
    /// <returns>Length in points.</returns>
    public static double Inch(double inches) => inches * PointsPerInch;
}
