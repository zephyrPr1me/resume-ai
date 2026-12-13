from pydantic import BaseModel, ConfigDict, Field


class StructuredOutput(BaseModel):
    model_config = ConfigDict(extra="forbid")


class ATSChecklistItem(StructuredOutput):
    item: str
    passed: bool


class AnalysisResult(StructuredOutput):
    score: int = Field(ge=0, le=100, description="Overall resume quality score")
    extractedSkills: list[str] = Field(description="Skills extracted from the resume")
    strongPoints: list[str] = Field(description="What makes the resume stand out")
    gapsAndWeaknesses: list[str] = Field(description="Areas for improvement")
    atsChecklist: list[ATSChecklistItem] = Field(
        description="ATS compatibility checklist"
    )


class AnalysisResponse(BaseModel):
    status: str = "success"
    filename: str
    analysis: AnalysisResult


class JobMatchResult(StructuredOutput):
    matchScore: int = Field(ge=0, le=100)
    matchedSkills: list[str]
    missingSkills: list[str]
    recommendations: str


class LearningPathItem(StructuredOutput):
    skill: str
    importance: str
    resources: str


class ProfileImprovementResult(StructuredOutput):
    atsOptimizedSummary: str
    improvedBulletPoints: list[str]
    learningPath: list[LearningPathItem]
