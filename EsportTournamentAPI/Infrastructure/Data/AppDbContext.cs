using EsportTournamentAPI.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace EsportTournamentAPI.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public DbSet<Tournament> Tournaments { get; set; }
    public DbSet<User> Users { get; set; }
}