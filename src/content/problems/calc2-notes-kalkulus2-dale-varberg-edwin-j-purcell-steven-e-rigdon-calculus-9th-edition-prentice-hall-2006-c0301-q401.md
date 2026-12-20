---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q401"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

Show that $f(x) = \frac{x}{e^x - 1} - \ln(1 - e^{-x})$ is decreasing for $x > 0$.

## Hint

Compute $f'$ and simplify it into a single fraction. Note that the domain requires $x > 0$.

## Solution

For $x > 0$ both $e^x - 1$ and $1 - e^{-x}$ are positive, so $f$ is defined there.

Differentiate the two terms. For the first, the quotient rule gives
$$\frac{d}{dx}\left(\frac{x}{e^x-1}\right) = \frac{(e^x-1) - xe^x}{(e^x-1)^2}.$$
For the second,
$$\frac{d}{dx}\ln(1 - e^{-x}) = \frac{e^{-x}}{1 - e^{-x}} = \frac{1}{e^x - 1}.$$
Therefore
$$f'(x) = \frac{(e^x-1) - xe^x}{(e^x-1)^2} - \frac{1}{e^x-1} = \frac{(e^x-1) - xe^x - (e^x-1)}{(e^x-1)^2} = -\frac{xe^x}{(e^x-1)^2}.$$
For $x > 0$, the numerator $xe^x$ is positive and the denominator $(e^x-1)^2$ is positive, so $f'(x) < 0$. Hence $f$ is decreasing on $(0, \infty)$.

$$\boxed{f'(x) = -\frac{xe^x}{(e^x-1)^2} < 0 \text{ for } x > 0, \text{ so } f \text{ is decreasing}}$$

