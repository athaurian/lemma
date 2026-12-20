---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q058
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 58
question_label: '58'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

58. If we use log scaling for the x-axis as well as the y-axis (called a log-log plot) and graph several power functions, we will also get lines. Using the result that, upon taking logs, $y = Cx^r$ becomes $\log y = \log C + r\log x$, identify the equations that are graphed in Figure 5.

Figure description: Figure 5 is a log-log plot, both axes logarithmic, with x-axis labeled $1, 2, 4, 7, 10$ and y-axis labeled $1$ through $8$ and then $10, 20, \dots, 80$. Three straight lines are drawn. One falls from about $(1, 14)$ to $(10, 1.5)$. One rises gently from $(1, 2)$ to about $(10, 7)$. One rises steeply, entering the bottom of the plot near $x \approx 2.2$ and reaching about $y \approx 50$ at $x = 10$. All three cross near $(4, 4)$.

## Hint

On log-log axes the equation $\log y = \log C + r\log x$ is a line whose slope is $r$ and whose height at $x = 1$ is $\log C$.

## Solution

On a log-log plot, $\log y = \log C + r\log x$ is a line with

- slope $r$ (the exponent), and
- value $y = C$ at $x = 1$ (since $\log x = 0$ there).

Reading Figure 5:

- **Gently rising line.** It passes through $(1, 2)$, so $C = 2$. It reaches about $y = 6.3$ at $x = 10$, so
  $$r = \frac{\log 6.3 - \log 2}{\log 10} \approx 0.5.$$
  Equation: $y = 2x^{1/2} = 2\sqrt{x}$.

- **Falling line.** It passes through $(1, \sim 14)$ and drops to about $1.4$ at $x = 10$, a factor of 10 over one decade:
  $$r \approx -1, \qquad C \approx 14.$$
  Equation: $y \approx 14x^{-1} = \dfrac{14}{x}$.

- **Steeply rising line.** It enters the plot at $y = 1$ near $x = 2.2$ and reaches about $y = 50$ at $x = 10$:
  $$r = \frac{\log 50 - \log 1}{\log 10 - \log 2.2} \approx \frac{1.70}{0.66} \approx 2.6.$$
  With $C\cdot 10^{2.6} \approx 50$, $C \approx 0.13$. Equation: $y \approx 0.13x^{2.6}$.

The three lines cross near $(4,4)$, which is consistent with all three equations giving about $4$ at $x = 4$: $2\sqrt{4} = 4$, $14/4 = 3.5$, and $0.13\cdot 4^{2.6} \approx 4.8$. As with any hand-drawn figure, the constants are approximate: the reliable information is the shape, slope $= r$, intercept $= \log C$.
