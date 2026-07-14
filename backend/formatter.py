import re


def repair_markdown(text: str) -> str:

    if not text:
        return ""

    # Normalize line endings
    text = text.replace("\r\n", "\n").strip()

    # Convert \( ... \) -> $...$
    text = re.sub(
        r"\\\((.*?)\\\)",
        r"$\1$",
        text,
        flags=re.DOTALL,
    )

    # Convert \[ ... \] -> $$...$$
    text = re.sub(
        r"\\\[(.*?)\\\]",
        lambda m: "\n$$\n" + m.group(1).strip() + "\n$$\n",
        text,
        flags=re.DOTALL,
    )

    # Remove trailing spaces
    text = "\n".join(line.rstrip() for line in text.splitlines())

    return text