using Microsoft.AspNetCore.Mvc;
using DvdRental.Api.Data;
using Microsoft.EntityFrameworkCore;
using DvdRental.Api.Models;

namespace DvdRental.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DVDsController : ControllerBase
{
    private readonly AppDbContext _context;

    public DVDsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
public async Task<IActionResult> GetDVDs(string? search)
{
    var query = _context.DVDs
        .AsNoTracking()
        .AsQueryable();

    if (!string.IsNullOrEmpty(search))
    {
        query = query.Where(d =>
            d.Title.Contains(search) ||
            d.Category.Contains(search));
    }

    var dvds = await query
        .Select(d => new
        {
            d.Id,
            d.Title,
            d.Category,
            d.ReleaseDate,
            d.DurationMinutes,
            d.Quantity,
            Available = d.Quantity - _context.Rentals.Count(r =>
                r.DvdId == d.Id &&
                r.ActualReturnDate == null)
        })
        .ToListAsync();

    return Ok(dvds);
}

    [HttpGet("{id}")]
    public async Task<IActionResult> GetDvd(int id)
    {
        var item = await _context.DVDs
            .Where(d => d.Id == id)
            .Select(d => new
            {
                d.Id,
                d.Title,
                d.ReleaseDate,
                d.Category,
                d.DurationMinutes,
                TotalCopies = d.Quantity,
                AvailableCopies = d.Quantity - _context.Rentals.Count(r =>
                    r.DvdId == d.Id &&
                    r.ActualReturnDate == null)
            })
            .FirstOrDefaultAsync();

        if (item == null)
        {
            return NotFound();
        }

        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] DVD dvd)
    {
        var existingDvd = await _context.DVDs
            .FirstOrDefaultAsync(d =>
                EF.Functions.Collate(d.Title, "NOCASE") == dvd.Title
            );


        if (existingDvd != null)
        {
            return Conflict(new
            {
                message = "A DVD with this title already exists."
            });
        }


        _context.DVDs.Add(dvd);

        await _context.SaveChangesAsync();


        return CreatedAtAction(
            nameof(GetDvd),
            new { id = dvd.Id },
            dvd
        );
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(
        int id,
        [FromBody] DVD updatedDvd
    )
    {
        var existingDvd = await _context.DVDs
            .FindAsync(id);


        if (existingDvd == null)
        {
            return NotFound();
        }



        var titleExists = await _context.DVDs
            .AnyAsync(d =>
                EF.Functions.Collate(d.Title, "NOCASE") == updatedDvd.Title
                && d.Id != id
            );


        if (titleExists)
        {
            return Conflict(new
            {
                message = "A DVD with this title already exists."
            });
        }



        existingDvd.Title = updatedDvd.Title;
        existingDvd.Category = updatedDvd.Category;
        existingDvd.ReleaseDate = updatedDvd.ReleaseDate;
        existingDvd.Quantity = updatedDvd.Quantity;
        existingDvd.DurationMinutes = updatedDvd.DurationMinutes;


        await _context.SaveChangesAsync();


        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var dvd = await _context.DVDs.FindAsync(id);

        if (dvd == null)
        {
            return NotFound(new
            {
                message = "DVD not found."
            });
        }

        var hasActiveRentals = await _context.Rentals
            .AnyAsync(r =>
                r.DvdId == id &&
                r.ActualReturnDate == null
            );

        if (hasActiveRentals)
        {
            return BadRequest(new
            {
                message = "Cannot delete this DVD because it has active rentals."
            });
        }

        _context.DVDs.Remove(dvd);

        await _context.SaveChangesAsync();

        return NoContent();
    }

}