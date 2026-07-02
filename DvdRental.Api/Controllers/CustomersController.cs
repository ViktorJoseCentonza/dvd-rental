using Microsoft.AspNetCore.Mvc;
using DvdRental.Api.Data;
using Microsoft.EntityFrameworkCore;
using DvdRental.Api.Models;

namespace DvdRental.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomersController : ControllerBase
{
    private readonly AppDbContext _context;

    public CustomersController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetCustomers(string? search)
    {
        var query = _context.Customers.AsQueryable();

        if (!string.IsNullOrEmpty(search))
        {
            query = query.Where(c =>
                c.FirstName.Contains(search) ||
                c.LastName.Contains(search) ||
                c.Email.Contains(search));
        }

        return Ok(await query.ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetCustomer(int id)
    {
        var item = await _context.Customers.FindAsync(id);

        if (item == null)
        {
            return NotFound();
        }

        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Customer customer)
    {
        var existingCustomer = await _context.Customers
            .FirstOrDefaultAsync(c =>
                EF.Functions.Collate(c.Email, "NOCASE") == customer.Email
            );


        if (existingCustomer != null)
        {
            return Conflict(new
            {
                message = "A customer with this email already exists."
            });
        }


        _context.Customers.Add(customer);

        await _context.SaveChangesAsync();


        return CreatedAtAction(
            nameof(GetCustomer),
            new { id = customer.Id },
            customer
        );
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(
        int id,
        [FromBody] Customer updatedCustomer
    )
    {
        var existingCustomer = await _context.Customers
            .FindAsync(id);


        if (existingCustomer == null)
        {
            return NotFound();
        }



        var emailExists = await _context.Customers
            .AnyAsync(c =>
                EF.Functions.Collate(c.Email, "NOCASE") == updatedCustomer.Email
                && c.Id != id
            );


        if (emailExists)
        {
            return Conflict(new
            {
                message = "A customer with this email already exists."
            });
        }



        existingCustomer.FirstName = updatedCustomer.FirstName;
        existingCustomer.LastName = updatedCustomer.LastName;
        existingCustomer.Email = updatedCustomer.Email;


        await _context.SaveChangesAsync();


        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var customer = await _context.Customers.FindAsync(id);

        if (customer == null)
        {
            return NotFound(new
            {
                message = "Customer not found."
            });
        }

        var hasActiveRentals = await _context.Rentals
            .AnyAsync(r =>
                r.CustomerId == id &&
                r.ActualReturnDate == null
            );

        if (hasActiveRentals)
        {
            return BadRequest(new
            {
                message = "Cannot delete this customer because they have active rentals."
            });
        }

        _context.Customers.Remove(customer);

        await _context.SaveChangesAsync();

        return NoContent();
    }

}