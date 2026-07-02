namespace DvdRental.Api.Models;
using System.ComponentModel.DataAnnotations;

public class DVD
{
    public int Id { get; set; }

    [Required]
    public string Title { get; set; } = string.Empty;

    [Required]
    public DateTime ReleaseDate { get; set; }

    [Required]
    public string Category { get; set; } = string.Empty;

    [Range(1, int.MaxValue)]
    public int DurationMinutes { get; set; }

    [Required]
    [Range(0, int.MaxValue)]
    public int Quantity { get; set; }

    public ICollection<Rental> Rentals { get; set; } = new List<Rental>();
}