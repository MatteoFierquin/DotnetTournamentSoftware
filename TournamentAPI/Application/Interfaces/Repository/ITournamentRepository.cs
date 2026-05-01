public interface ITournamentRepository
{
    Task<Tournament> CreateAsync(Tournament tournament);
}