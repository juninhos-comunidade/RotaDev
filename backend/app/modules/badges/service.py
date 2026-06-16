from app.modules.badges.fake_data import BADGES, USER_BADGES


def user_has_badge(user_id: int, badge_code: str):
    for user_badge in USER_BADGES:
        if (
            user_badge["user_id"] == user_id
            and user_badge["badge_code"] == badge_code
        ):
            return True

    return False


def get_badge_by_code(badge_code: str):
    for badge in BADGES:
        if badge["code"] == badge_code:
            return badge

    return None


def grant_badge(user_id: int, badge_code: str):
    if user_has_badge(user_id, badge_code):
        return None

    badge = get_badge_by_code(badge_code)

    if badge is None:
        return None

    USER_BADGES.append({
        "user_id": user_id,
        "badge_code": badge_code
    })

    return badge


def check_and_grant_badges(user_id: int, completed_steps: int, progress: int):
    new_badges = []

    if completed_steps >= 1:
        badge = grant_badge(user_id, "first_step")

        if badge:
            new_badges.append(badge)

    if completed_steps >= 5:
        badge = grant_badge(user_id, "five_steps")

        if badge:
            new_badges.append(badge)

    if progress == 100:
        badge = grant_badge(user_id, "trail_completed")

        if badge:
            new_badges.append(badge)

    return new_badges