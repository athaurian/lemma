---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q382
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q382.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$w(z) = \frac{z^2+1}{z}$$

## Hint

Split the fraction: $w(z) = z + \frac{1}{z}$. This exposes the slant asymptote and makes $w' = 1 - \frac{1}{z^2}$ easy.

## Solution

The domain is $z \ne 0$; $z = 0$ is a vertical asymptote. Since
$$w(z) = z + \frac1z,$$
the line $y = z$ is a slant asymptote, approached as $z \to \pm\infty$. The function is odd, $w(-z) = -w(z)$, so the graph is symmetric about the origin; there is no zero, since $z^2 + 1 > 0$.

$$w'(z) = 1 - \frac{1}{z^2} = \frac{(z-1)(z+1)}{z^2},$$
so the critical points are $z = \pm 1$. Since $w' > 0$ for $|z| > 1$ and $w' < 0$ for $|z| < 1$ (with $z \ne 0$),
$$w(-1) = -2 \text{ is a local maximum}, \qquad w(1) = 2 \text{ is a local minimum}.$$

$$w''(z) = \frac{2}{z^3},$$
so the graph is concave down on $(-\infty,0)$ and concave up on $(0,\infty)$; there is no inflection point because $z=0$ is excluded.

Limits: $w(z) \to -\infty$ as $z \to 0^-$ and $w(z) \to +\infty$ as $z \to 0^+$.

Sketch: the left branch rises to the local maximum $(-1,-2)$ and then follows the asymptote $z=0$ downward; the right branch comes from $+\infty$ along the asymptote, drops to the local minimum $(1,2)$, and then climbs along the slant asymptote $y = z$.

$$\boxed{\text{local max } (-1,-2), \quad \text{local min } (1,2), \quad \text{asymptotes } z = 0 \text{ and } y = z}$$
