from app.modules.trails.fake_data import TRAILS


def get_all_trails():
    return TRAILS


def get_trail_by_id(trail_id: int):
    for trail in TRAILS:
        if trail["id"] == trail_id:
            return trail

    return None


def calculate_progress(steps):
    total_steps = len(steps)

    if total_steps == 0:
        return 0

    completed_steps = 0

    for step in steps:
        if step["completed"]:
            completed_steps += 1

    progress = round((completed_steps / total_steps) * 100)

    return progress


def complete_step(trail_id: int, step_id: int):
    trail = get_trail_by_id(trail_id)

    if trail is None:
        return None

    selected_step = None

    for step in trail["steps"]:
        if step["id"] == step_id:
            selected_step = step
            break

    if selected_step is None:
        return None

    selected_step["completed"] = True

    progress = calculate_progress(trail["steps"])

    return {
        "trail": trail,
        "completed_step": selected_step,
        "progress": progress,
    }