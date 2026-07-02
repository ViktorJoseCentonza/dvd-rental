using DvdRental.Api.Models;

namespace DvdRental.Api.Data;

public static class SeedData
{
    public static void Initialize(AppDbContext context)
    {
        if (context.Customers.Any() || context.DVDs.Any() || context.Rentals.Any())
        {
            return;
        }

        var customers = new List<Customer>
        {
            new()
            {
                FirstName = "John",
                LastName = "Smith",
                Email = "john.smith@email.com"
            },

            new()
            {
                FirstName = "Anna",
                LastName = "Rossi",
                Email = "anna.rossi@email.com"
            },

            new()
            {
                FirstName = "Marco",
                LastName = "Bianchi",
                Email = "marco.bianchi@email.com"
            },

            new()
            {
                FirstName = "Laura",
                LastName = "Verdi",
                Email = "laura.verdi@email.com"
            },

            new()
            {
                FirstName = "James",
                LastName = "Wilson",
                Email = "james.wilson@email.com"
            }
        };

        context.Customers.AddRange(customers);
        context.SaveChanges();


        var dvds = new List<DVD>
        {
            new()
            {
                Title = "The Matrix",
                ReleaseDate = new DateTime(1999, 3, 31),
                Category = "Sci-Fi",
                DurationMinutes = 136,
                Quantity = 3
            },

            new()
            {
                Title = "The Godfather",
                ReleaseDate = new DateTime(1972, 3, 24),
                Category = "Crime",
                DurationMinutes = 175,
                Quantity = 2
            },

            new()
            {
                Title = "Interstellar",
                ReleaseDate = new DateTime(2014, 11, 7),
                Category = "Sci-Fi",
                DurationMinutes = 169,
                Quantity = 4
            },

            new()
            {
                Title = "Inception",
                ReleaseDate = new DateTime(2010, 7, 16),
                Category = "Thriller",
                DurationMinutes = 148,
                Quantity = 1
            },

            new()
            {
                Title = "Jurassic Park",
                ReleaseDate = new DateTime(1993, 6, 11),
                Category = "Adventure",
                DurationMinutes = 127,
                Quantity = 5
            }
        };

        context.DVDs.AddRange(dvds);
        context.SaveChanges();


        var rentals = new List<Rental>
        {
            new()
            {
                CustomerId = customers[0].Id,
                DvdId = dvds[0].Id,
                RentalDate = DateTime.Now.AddDays(-2),
                ExpectedReturnDate = DateTime.Now.AddDays(5),
                ActualReturnDate = null
            },

            new()
            {
                CustomerId = customers[1].Id,
                DvdId = dvds[1].Id,
                RentalDate = DateTime.Now.AddDays(-1),
                ExpectedReturnDate = DateTime.Now.AddDays(6),
                ActualReturnDate = null
            },

            new()
            {
                CustomerId = customers[2].Id,
                DvdId = dvds[0].Id,
                RentalDate = DateTime.Now.AddDays(-3),
                ExpectedReturnDate = DateTime.Now.AddDays(4),
                ActualReturnDate = null
            },

            new()
            {
                CustomerId = customers[3].Id,
                DvdId = dvds[2].Id,
                RentalDate = DateTime.Now.AddDays(-5),
                ExpectedReturnDate = DateTime.Now.AddDays(2),
                ActualReturnDate = null
            },

            new()
            {
                CustomerId = customers[4].Id,
                DvdId = dvds[4].Id,
                RentalDate = DateTime.Now.AddDays(-20),
                ExpectedReturnDate = DateTime.Now.AddDays(-13),
                ActualReturnDate = DateTime.Now.AddDays(-15)
            }
        };

        context.Rentals.AddRange(rentals);
        context.SaveChanges();
    }
}