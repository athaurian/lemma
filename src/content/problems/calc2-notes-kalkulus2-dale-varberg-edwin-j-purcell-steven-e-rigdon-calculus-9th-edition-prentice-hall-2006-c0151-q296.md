---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q296
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

What conclusions can you draw about $f$ from the information that $f'(c) = f''(c) = 0$ and $f'''(c) > 0$?

## Hint

Apply the second derivative test to $f'$: $f'''$ is the second derivative of $f'$.

## Solution

The information says that at $x = c$ the first and second derivatives of $f$ vanish, while the third is positive.

**$f'$ has a local minimum at $c$ with value $0$.** Indeed, for $g = f'$ we have $g'(c) = f''(c) = 0$ and $g''(c) = f'''(c) > 0$, so the second derivative test says $g = f'$ has a local minimum at $c$, and that minimum value is $g(c) = f'(c) = 0$. Hence $f'(x) \ge 0$ for all $x$ near $c$.

**$f$ has a horizontal inflection point at $c$, not an extremum.** Since $f' \ge 0$ on a neighborhood of $c$, $f$ is increasing on both sides: it does not change from increasing to decreasing or vice versa, so there is no local maximum or minimum at $c$.

**The concavity changes from down to up at $c$.** $f''(c) = 0$ and $f'''$ is the derivative of $f''$: $f'''(c) > 0$ means $f''$ is increasing near $c$, so it passes from negative values (concave down) to positive values (concave up) as $x$ crosses $c$. Thus $(c, f(c))$ is an inflection point.

Summary: $(c, f(c))$ is a stationary inflection point of $f$, where the graph changes from concave down to concave up; $f$ has no local extremum there. (Example: $f(x) = x^3$ at $c = 0$.)
