---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q103"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 52
question_label: "52"
points: null
language: "en"
topics:
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

52. Show that if $A$, $B$, and $C$ are sets, then
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|.$$
(This is a special case of the inclusion–exclusion principle, which will be studied in Chapter 8.)

## Hint

Apply the two-set inclusion–exclusion formula $|X \cup Y| = |X| + |Y| - |X \cap Y|$ twice: first to $A \cup B$, then to $(A \cup B) \cup C$, noting $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$.

## Solution

Assume the sets are finite. By inclusion–exclusion for two sets:
$|A \cup B \cup C| = |A \cup B| + |C| - |(A \cup B) \cap C|$
$= |A| + |B| - |A \cap B| + |C| - |(A \cap C) \cup (B \cap C)|$.
Now apply the two-set formula again to the last term:
$|(A \cap C) \cup (B \cap C)| = |A \cap C| + |B \cap C| - |(A \cap C) \cap (B \cap C)| = |A \cap C| + |B \cap C| - |A \cap B \cap C|$.
Substituting gives
$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$.
