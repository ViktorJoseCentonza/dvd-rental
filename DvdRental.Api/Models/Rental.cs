namespace DvdRental.Api.Models;

using System.ComponentModel.DataAnnotations;

public class Rental
{
    public int Id { get; set; }

    [Range(1, int.MaxValue)]
    public int CustomerId { get; set; }

    public Customer Customer { get; set; } = null!;

    [Range(1, int.MaxValue)]
    public int DvdId { get; set; }

    public DVD DVD { get; set; } = null!;

    public DateTime RentalDate { get; set; }

    public DateTime ExpectedReturnDate { get; set; }

    public DateTime? ActualReturnDate { get; set; }
}