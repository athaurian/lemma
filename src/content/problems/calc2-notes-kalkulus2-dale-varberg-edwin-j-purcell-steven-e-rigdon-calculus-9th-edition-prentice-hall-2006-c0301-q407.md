---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q407"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 54
question_label: "54"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q407.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R$ be the region bounded by $x = 0$, $y = e^x$, and the tangent line to $y = e^x$ that goes through the origin. Find

(a) the area of $R$;

(b) the volume of the solid obtained when $R$ is revolved about the x-axis.

## Hint

Find the point of tangency by requiring the tangent line to pass through the origin. Then the region lies between the curve and the line on $[0,1]$.

## Solution

Let the point of tangency be $(a, e^a)$. The tangent line there is
$$y - e^a = e^a(x - a), \quad \text{that is} \quad y = e^a x + e^a(1-a).$$
It passes through the origin exactly when $e^a(1-a) = 0$, so $a = 1$. The tangent line is therefore $y = ex$, and $R$ is bounded by $x = 0$, $y = e^x$ and $y = ex$. On $[0,1]$ the convex curve $e^x$ lies above its tangent line.

(a) The area is
$$A = \int_0^1 \left(e^x - ex\right)\,dx = \left[e^x - \frac{e}{2}x^2\right]_0^1 = \left(e - \frac{e}{2}\right) - 1 = \frac{e}{2} - 1 \approx 0.3591.$$

(b) Revolving about the x-axis gives washers with outer radius $e^x$ and inner radius $ex$:
$$V = \pi\int_0^1 \left(e^{2x} - e^2x^2\right)\,dx = \pi\left[\frac{e^{2x}}{2} - \frac{e^2x^3}{3}\right]_0^1 = \pi\left(\frac{e^2-1}{2} - \frac{e^2}{3}\right) = \pi\left(\frac{e^2}{6} - \frac{1}{2}\right) \approx 2.2981.$$

$$\boxed{\text{(a) } A = \frac{e}{2} - 1 \qquad \text{(b) } V = \pi\left(\frac{e^2}{6} - \frac{1}{2}\right)}$$

