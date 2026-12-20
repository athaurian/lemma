---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q420
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 54
question_label: '54'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 194 / book p. 185)
has_diagram: false
has_illegible: true
---

## Problem

Let $f$ be a continuous function with $f(-3) = f(0) = 2$. If the graph of $y = f'(x)$ is as shown in Figure 11, sketch a possible graph for $y = f(x)$.

## Hint

Reconstruct $f$ from $f'$: $f$ rises where $f' > 0$ and falls where $f' < 0$, has extrema where $f'$ changes sign, and bends according to whether $f'$ is increasing or decreasing. Start from the known values $f(-3) = f(0) = 2$.

## Solution

Since $f(-3) = f(0) = 2$, Rolle's Theorem guarantees a zero of $f'$ somewhere in $(-3,0)$ - consistent with the figure.

The sketch is obtained by "integrating the figure" from $x = -3$: at each $x$, the slope of $f$ equals the height of the $f'$ graph, and
$$f(x) = 2 + \int_{-3}^{x} f'(t)\,dt.$$
Where the $f'$ graph is positive the curve $f$ rises; where it is negative $f$ falls; at each zero of $f'$ across which the graph changes sign, $f$ has a local maximum (from $+$ to $-$) or minimum (from $-$ to $+$); where $f'$ has a local extremum, $f$ has an inflection point. The net area under $f'$ from $-3$ to $0$ must be $0$, since $f(-3) = f(0)$.

[ILLEGIBLE: npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf, page 194 - Figure 11 cannot be read reliably from the scan's text layer, so the exact turning points cannot be located.]
