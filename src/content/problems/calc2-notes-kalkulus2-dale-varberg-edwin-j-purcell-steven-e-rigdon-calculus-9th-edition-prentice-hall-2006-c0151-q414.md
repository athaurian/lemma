---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q414
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

What conclusions can you draw about $f$ from the information that $f'(c) = f''(c) = 0$ and $f'''(c) > 0$?

## Hint

$f'''(c) > 0$ says $f''$ is increasing at $c$. Track the consequences down the ladder: $f''$, then $f'$, then $f$.

## Solution

Since $f'''(c) > 0$ (and $f'''$ is continuous at $c$), $f''$ is strictly increasing near $x = c$. Together with $f''(c) = 0$ this gives
$$f''(x) < 0 \text{ for } x \text{ just below } c, \qquad f''(x) > 0 \text{ for } x \text{ just above } c.$$

So $f'$ is decreasing just before $c$ and increasing just after: $f'$ has a local minimum at $c$, and since $f'(c) = 0$,
$$f'(x) \ge 0 \text{ near } c \text{ on both sides}.$$

Hence $f$ is increasing through $x = c$ with a horizontal tangent: $x = c$ is not a local extremum. However, the concavity changes from down to up at $c$, so $(c, f(c))$ is a point of inflection.

$$\boxed{(c, f(c)) \text{ is an inflection point with horizontal tangent; } f \text{ has no extremum at } c}$$
