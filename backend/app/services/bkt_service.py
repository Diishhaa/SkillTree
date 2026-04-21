from ..engine.bkt import BKTParams, get_mastery_status, update_knowledge


SKILL_LEVEL_TO_P_L0 = {
    "beginner": 0.1,
    "intermediate": 0.3,
    "advanced": 0.6,
}


def get_initial_mastery(skill_level: str) -> float:
    try:
        return SKILL_LEVEL_TO_P_L0[skill_level]
    except KeyError as exc:
        raise ValueError(f"Unsupported skill level: {skill_level}") from exc


def update_mastery_sequence(
    current_p_l: float,
    correctness_sequence: list[bool],
    *,
    p_t: float,
    p_g: float,
    p_s: float,
) -> float:
    params = BKTParams(p_l0=current_p_l, p_t=p_t, p_g=p_g, p_s=p_s)
    updated_p_l = current_p_l
    for is_correct in correctness_sequence:
        updated_p_l = update_knowledge(updated_p_l, is_correct, params)
    return updated_p_l


def is_mastered(mastery: float, threshold: float = 0.85) -> bool:
    return get_mastery_status(mastery, threshold=threshold)


# TODO: Add adaptive difficulty scaling based on attempt history
