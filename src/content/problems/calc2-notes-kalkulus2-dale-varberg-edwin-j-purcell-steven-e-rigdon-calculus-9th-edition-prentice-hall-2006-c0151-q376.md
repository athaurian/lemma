---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q376
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q376.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$g(s) = \frac{(s-\pi)^2}{s}$$

## Hint

Divide out first: $g(s) = s - 2\pi + \frac{\pi^2}{s}$. The vertical asymptote is $s = 0$ and the graph has a slant asymptote. Then use $g'$ and $g''$.

## Solution

The domain is $s \ne 0$. Writing
$$g(s) = \frac{s^2 - 2\pi s + \pi^2}{s} = s - 2\pi + \frac{\pi^2}{s},$$
we see that $s = 0$ is a vertical asymptote and $y = s - 2\pi$ is a slant asymptote (the graph approaches the line as $s \to \pm\infty$). There are no $s$-intercepts other than $s = \pi$ (a double root, so the graph touches the axis there).

$$g'(s) = 1 - \frac{\pi^2}{s^2} = \frac{(s-\pi)(s+\pi)}{s^2},$$
so the critical points are $s = \pm\pi$. Sign analysis: $g' > 0$ on $(-\infty,-\pi)$ and $(\pi,\infty)$, and $g' < 0$ on $(-\pi,0)$ and $(0,\pi)$. Thus
$$g(-\pi) = -4\pi \text{ is a local maximum}, \qquad g(\pi) = 0 \text{ is a local minimum}.$$

$$g''(s) = \frac{2\pi^2}{s^3},$$
so $g$ is concave down on $(-\infty, 0)$ and concave up on $(0, \infty)$. There is no inflection point, since $s = 0$ is not in the domain.

Limits: as $s \to 0^-$, $g(s) \to -\infty$, and as $s \to 0^+$, $g(s) \to +\infty$.

Sketch: the left branch rises to the local maximum $(-\pi, -4\pi)$, then follows the vertical asymptote down to $-\infty$; the right branch comes down from $+\infty$ along the asymptote, touches the $s$-axis at the local minimum $(\pi, 0)$, and then rises along the slant asymptote $y = s - 2\pi$.

$$\boxed{\text{local max } (-\pi, -4\pi), \quad \text{local min } (\pi, 0), \quad \text{asymptotes } s = 0 \text{ and } y = s - 2\pi}$$
