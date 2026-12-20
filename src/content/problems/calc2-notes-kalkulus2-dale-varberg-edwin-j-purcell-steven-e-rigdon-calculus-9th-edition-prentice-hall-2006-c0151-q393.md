---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q393
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q393.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = \frac{5.235x^3 - 1.245x^2}{7.126x - 3.141}$$

## Hint

Clear the decimals, factor the numerator and denominator, and note that numerator degree exceeds denominator degree by two, so a long division exposes a parabolic asymptote. Then study $f'$ and $f''$ numerically.

## Solution

Multiply numerator and denominator by $1000$:
$$f(x) = \frac{5235x^3 - 1245x^2}{7126x - 3141} = \frac{15x^2(349x - 83)}{7126x - 3141}.$$

The domain is $x \ne \frac{3141}{7126} \approx 0.4408$, and $x \approx 0.4408$ is a vertical asymptote. The zeros are $x = 0$ (double, so the graph touches the axis) and $x = \frac{83}{349} \approx 0.2378$. A $y$-intercept is $f(0) = 0$.

Since the numerator has degree two more than the denominator, long division gives
$$f(x) = q(x) + \frac{206.4}{7126x - 3141}, \qquad q(x) \approx 0.7346x^2 + 0.1491x + 0.06572,$$
and $f(x) - q(x) \to 0$ as $x \to \pm\infty$: the graph approaches the parabola $y = q(x)$.

Differentiating (decimals shown):
$$f'(x) = \frac{74609220x^3 - 58201275x^2 + 7821090x}{(7126x - 3141)^2},$$
whose numerator is $74609220\,x(x - 0.17255)(x - 0.60754)$. The critical points are therefore
$$x = 0, \quad x \approx 0.1725, \quad x \approx 0.6075.$$
The sign pattern (denominator is always positive) is: $f' < 0$ on $(-\infty, 0)$, $f' > 0$ on $(0, 0.1725)$, $f' < 0$ on $(0.1725, 0.6075)$ (excluding the pole), and $f' > 0$ on $(0.6075, \infty)$. Hence
$$f(0) = 0 \text{ is a local minimum}, \quad f(0.1725) \approx 0.00532 \text{ is a local maximum}, \quad f(0.6075) \approx 0.6012 \text{ is a local minimum}.$$

$$f''(x) = \frac{531665301720x^3 - 703042680060x^2 + 309887322210x - 24566043690}{361857396376x^3 - 478498771548x^2 + 210912804018x - 30988732221},$$
whose numerator has the single real zero $x \approx 0.1004$, with $f(0.1004) \approx 0.0030$. So $(0.1004, 0.0030)$ is an inflection point (the concavity also changes across the pole).

Limits at the pole: as $x \to 0.4408^-$, $f(x) \to -\infty$, and as $x \to 0.4408^+$, $f(x) \to +\infty$.

Sketch: the left branch dips through the double zero at the origin, rises slightly to the local maximum at $(0.1725, 0.0053)$, crosses the axis at $x \approx 0.2378$, and drops to $-\infty$ at the pole. The right branch comes from $+\infty$, falls to the local minimum at $(0.6075, 0.6012)$, and then rises, following the parabola $y = q(x)$.

$$\boxed{\text{local max } (0.1725, 0.0053), \quad \text{local min } (0, 0) \text{ and } (0.6075, 0.6012), \quad \text{inflection } (0.1004, 0.0030), \quad \text{vertical asymptote } x \approx 0.4408}$$
