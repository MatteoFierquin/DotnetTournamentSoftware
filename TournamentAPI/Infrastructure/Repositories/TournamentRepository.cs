using EsportTournamentAPI.Application.Interfaces.Repository;
using EsportTournamentAPI.Domain.Entities;
using EsportTournamentAPI.Infrastructure.Data;

namespace EsportTournamentAPI.Infrastructure.Repositories;

public class TournamentRepository : ITournamentRepository
{
    private readonly AppDbContext _context;

    public TournamentRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Tournament> CreateAsync(Tournament tournament)
    {
        _context.Tournaments.Add(tournament);
        await _context.SaveChangesAsync();
        return tournament;
    }
}