using Microsoft.EntityFrameworkCore;
using DvdRental.Api.Models;

namespace DvdRental.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions options)
        : base(options)
    {
    }

    public DbSet<Customer> Customers { get; set; }

    public DbSet<DVD> DVDs { get; set; }

    public DbSet<Rental> Rentals { get; set; }


    protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<Customer>()
        .Property(c => c.Email)
        .UseCollation("NOCASE");


    modelBuilder.Entity<Customer>()
        .HasIndex(c => c.Email)
        .IsUnique();



    modelBuilder.Entity<DVD>()
        .Property(d => d.Title)
        .UseCollation("NOCASE");


    modelBuilder.Entity<DVD>()
        .HasIndex(d => d.Title)
        .IsUnique();
}
}