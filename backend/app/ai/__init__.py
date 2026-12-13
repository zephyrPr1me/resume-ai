from .service import (
    analyze_resume,
    match_resume_to_job,
    optimize_profile,
)

call_openrouter_api = analyze_resume
call_match_api = match_resume_to_job
call_optimization_api = optimize_profile

__all__ = [
    "analyze_resume",
    "call_match_api",
    "call_openrouter_api",
    "call_optimization_api",
    "match_resume_to_job",
    "optimize_profile",
]
