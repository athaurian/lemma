---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q348
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.3"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps23
question_number: 48
question_label: '48'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 123 / book p. 114)"
has_diagram: false
---

## Problem

Develop a rule for $D_x[f(x)g(x)h(x)]$.

## Hint

Group the last two factors and apply the Product Rule twice.

## Solution

Treat $f(x)g(x)h(x)$ as the product of $f(x)$ and the product $g(x)h(x)$, and apply the Product Rule twice:

$$D_x[fgh] = f' \cdot (gh) + f \cdot D_x[gh] = f'gh + f(g'h + gh').$$

So the rule is

$$D_x[f(x)g(x)h(x)] = f'(x)g(x)h(x) + f(x)g'(x)h(x) + f(x)g(x)h'(x).$$
