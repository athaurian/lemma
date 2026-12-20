---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q135"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q135.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

The geographic center of a region (county, state, country) is defined to be the centroid of that region. Use the map in Figure 24 to approximate the geographic center of Illinois. All distances are approximate and are in miles. The given east-west distances are 20 miles apart. You will also need the distances between the eastern boundary of the state and the line running north/south that forms the eastern boundary of the state. Beginning with the northernmost dimensions, the distances are 13 and 10 miles, and beginning with the southernmost dimensions, the distances are 85 (at the southern tip), 50, 30, 25, 15, and 10 miles. Assume that all other east/west dimensions are measured from the easternmost boundary.

## Hint

Model the state as horizontal strips 20 miles tall whose widths are given in the figure. Measure $y$ southward from the northern border, and measure $x$ westward from the easternmost boundary, shifting each strip west by the distances listed in the problem.

## Solution

Take $y$ from the northern border southward (the state is 380 miles tall) and $x$ westward from the easternmost boundary. From Figure 24 the widths at $y = 0, 20, \ldots, 360$ are

$$140,\ 132,\ 139,\ 151,\ 184,\ 179,\ 192,\ 209,\ 212,\ 206,\ 191,\ 170,\ 167,\ 155,\ 137,\ 124,\ 95,\ 79,\ 58,$$

and the width shrinks to 0 at the southern tip $y = 380$.

The eastern boundary is not a straight line. According to the problem, at the northernmost levels the boundary lies 13 and 10 miles west of the reference line, and at the southernmost levels the distances are 85 (tip), 50, 30, 25, 15, and 10 miles going north, while elsewhere the widths are measured from the easternmost boundary. So the eastern edge of the strip at level $y$ is at $x = e(y)$, with $e = 13, 10$ at $y = 0, 20$, $e = 0$ in the middle, $e = 10, 15, 25, 30, 50$ at $y = 280, 300, 320, 340, 360$, and $e = 85$ at the tip $y = 380$.

Interpolating the widths and the offsets linearly between the given levels, the area is

$$A = \int_0^{380} w(y)\,dy = \frac{20}{2}\left(140 + 58 + 2\sum_{i=1}^{17} w_i\right) + \frac{20\cdot 58}{2} = 56420 + 580 = 57000 \text{ mi}^2.$$

The centroid coordinates are

$$\bar{y} = \frac{1}{A}\int_0^{380} y\,w(y)\,dy = \frac{28999600/3}{57000} = \frac{144998}{855} \approx 169.6,$$

$$\bar{x} = \frac{1}{A}\int_0^{380} \left(e(y) + \frac{w(y)}{2}\right)w(y)\,dy = \frac{4991370}{57000} = \frac{166379}{1900} \approx 87.6.$$

Thus the geographic center is about 169.6 miles south of the northern border (about 210.4 miles north of the southern tip) and about 87.6 miles west of the easternmost boundary.

$$\boxed{(\bar{x}, \bar{y}) \approx (87.6,\ 169.6) \text{ miles west and south of the northeast reference point}}$$
