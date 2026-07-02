using Microsoft.AspNetCore.Mvc;
using DvdRental.Api.Data;
using Microsoft.EntityFrameworkCore;
using DvdRental.Api.Models;
using DvdRental.Api.DTOs.Rentals;

namespace DvdRental.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RentalsController : ControllerBase
{
    private readonly AppDbContext _context;

    public RentalsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetRentals(
        int? customerId,
        string? title)
    {
        var query = _context.Rentals
            .Include(r => r.Customer)
            .Include(r => r.DVD)
            .AsQueryable();

        if (customerId.HasValue)
        {
            query = query.Where(r => r.CustomerId == customerId.Value);
        }

        if (!string.IsNullOrEmpty(title))
        {
            query = query.Where(r =>
                r.DVD.Title.Contains(title));
        }

        var rentals = await query
            .Select(r => new
            {
                r.Id,

                Customer = new
                {
                    r.Customer.Id,
                    r.Customer.FirstName,
                    r.Customer.LastName,
                    r.Customer.Email
                },

                DVD = new
                {
                    r.DVD.Id,
                    r.DVD.Title
                },

                r.RentalDate,
                r.ExpectedReturnDate,
                r.ActualReturnDate
            })
            .ToListAsync();

        return Ok(rentals);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetRental(int id)
    {
        var item = await _context.Rentals.FindAsync(id);

        if (item == null)
        {
            return NotFound(new
            {
                message = "Rental not found."
            });
        }

        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateRentalDto dto)
    {
        var dvd = await _context.DVDs
            .FirstOrDefaultAsync(d => d.Id == dto.DvdId);

        if (dvd == null)
        {
            return BadRequest(new
            {
                message = "DVD does not exist."
            });
        }

        var customerExists = await _context.Customers
            .AnyAsync(c => c.Id == dto.CustomerId);

        if (!customerExists)
        {
            return BadRequest(new
            {
                message = "Customer does not exist."
            });
        }

        var rentedCopies = await _context.Rentals
            .CountAsync(r =>
                r.DvdId == dto.DvdId &&
                r.ActualReturnDate == null);

        if (rentedCopies >= dvd.Quantity)
        {
            return BadRequest(new
            {
                message = "No copies available."
            });
        }

        if (dto.ExpectedReturnDate < dto.RentalDate)
        {
            return BadRequest(new
            {
                message = "Expected return date cannot be before rental date."
            });
        }

        var rental = new Rental
        {
            CustomerId = dto.CustomerId,
            DvdId = dto.DvdId,
            RentalDate = dto.RentalDate,
            ExpectedReturnDate = dto.ExpectedReturnDate
        };

        _context.Rentals.Add(rental);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // unimplemented, Rentals should probably not need to be edited.
    // [HttpPut("{id}")]
    // public async Task<IActionResult> Update(int id, [FromBody] Rental updatedRental)
    // {
    //     var existingRental = await _context.Rentals.FindAsync(id);
    //
    //     if (existingRental == null)
    //     {
    //         return NotFound();
    //     }
    //
    //     existingRental.RentalDate = updatedRental.RentalDate;
    //     existingRental.CustomerId = updatedRental.CustomerId;
    //     existingRental.DvdId = updatedRental.DvdId;
    //     existingRental.ExpectedReturnDate = updatedRental.ExpectedReturnDate;
    //     existingRental.ActualReturnDate = updatedRental.ActualReturnDate;
    //
    //     await _context.SaveChangesAsync();
    //
    //     return NoContent();
    // }

    [HttpPut("{id}/return")]
    public async Task<IActionResult> Return(int id)
    {
        var rental = await _context.Rentals
            .FirstOrDefaultAsync(r => r.Id == id);

        if (rental == null)
        {
            return NotFound(new
            {
                message = "Rental not found."
            });
        }

        if (rental.ActualReturnDate != null)
        {
            return BadRequest(new
            {
                message = "DVD already returned."
            });
        }

        rental.ActualReturnDate = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var rental = await _context.Rentals.FindAsync(id);

        if (rental == null)
        {
            return NotFound(new
            {
                message = "Rental not found."
            });
        }

        _context.Rentals.Remove(rental);

        await _context.SaveChangesAsync();

        return NoContent();
    }
}