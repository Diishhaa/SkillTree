class BKTParams:
    def __init__(self, p_l0=0.3, p_t=0.1, p_g=0.2, p_s=0.1):
        self.p_l0 = p_l0  # Initial mastery
        self.p_t = p_t    # Transition (learning)
        self.p_g = p_g    # Guess
        self.p_s = p_s    # Slip

def update_knowledge(p_l, correct, params=BKTParams()):
    """
    Update the probability of mastery based on the correctness of an answer.
    """
    if correct:
        p_l_given_result = (p_l * (1 - params.p_s)) / (p_l * (1 - params.p_s) + (1 - p_l) * params.p_g)
    else:
        p_l_given_result = (p_l * params.p_s) / (p_l * params.p_s + (1 - p_l) * (1 - params.p_g))
    
    # Apply transition probability (probability of learning the skill after this attempt)
    p_l_new = p_l_given_result + (1 - p_l_given_result) * params.p_t
    return round(p_l_new, 4)

def get_mastery_status(p_l, threshold=0.85):
    """
    Determine if a topic is mastered based on a threshold.
    """
    return p_l >= threshold
