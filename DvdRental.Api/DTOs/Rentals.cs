namespace DvdRental.Api.DTOs.Rentals;

public class CreateRentalDto
{
    public int CustomerId { get; set; }
    public int DvdId { get; set; }
    public DateTime RentalDate { get; set; }
    public DateTime ExpectedReturnDate { get; set; }
}

// unimplemented, Rentals should probably not need to be updated.
// public class UpdateRentalDto
// {
//     public int CustomerId { get; set; }
//     public int DvdId { get; set; }
//     public DateTime RentalDate { get; set; }
//     public DateTime ExpectedReturnDate { get; set; }
//     public DateTime? ActualReturnDate { get; set; }
// }