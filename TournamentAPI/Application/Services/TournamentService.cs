public class TournamentService
{
    private readonly ITournamentRepository _repo;

    public TournamentService(ITournamentRepository repo)
    {
        _repo = repo;
    }

    public async Task<Tournament> CreateAsync(CreateTournamentDto dto)
    {
        var tournament = new Tournament
        {
            Name = dto.Name,
            MaxPlayers = dto.MaxPlayers
        };

        return await _repo.CreateAsync(tournament);
    }
}