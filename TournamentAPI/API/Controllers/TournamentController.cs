using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using EsportTournamentAPI.Application.Services;

namespace EsportTournamentAPI.API.Controllers;

[ApiController]
[Route("api/tournaments")]
[Authorize]
public class TournamentController : ControllerBase
{
    private readonly TournamentService _service;

    public TournamentController(TournamentService service)
    {
        _service = service;
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create(CreateTournamentDto dto)
    {
        var result = await _service.CreateAsync(dto);
        return Ok(result);
    }
}