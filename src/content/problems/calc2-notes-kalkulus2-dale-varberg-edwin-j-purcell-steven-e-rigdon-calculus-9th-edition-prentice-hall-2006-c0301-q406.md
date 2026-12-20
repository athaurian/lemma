---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q406"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 53
question_label: "53"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q406.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x) = \frac{\ln x}{1+(\ln x)^2}$ for $x$ in $(0, \infty)$. Find

(a) $\lim_{x \to 0^+} f(x)$ and $\lim_{x \to \infty} f(x)$;

(b) the maximum and minimum values of $f(x)$;

(c) $F'(\sqrt{e})$ if $F(x) = \int_1^x f(t)\,dt$.

## Hint

Substitute $u = \ln x$ and study $g(u) = \frac{u}{1+u^2}$. For (c) use the Fundamental Theorem of Calculus.

## Solution

Let $u = \ln x$, so that $f(x) = g(u) = \frac{u}{1+u^2}$.

(a) As $x \to 0^+$, $u \to -\infty$ and $g(u) \to 0$ since the denominator grows like $u^2$. As $x \to \infty$, $u \to \infty$ and again $g(u) \to 0$. Thus both limits are $0$.

(b) Differentiate $g$:
$$g'(u) = \frac{(1+u^2) - u(2u)}{(1+u^2)^2} = \frac{1-u^2}{(1+u^2)^2}.$$
This is zero at $u = \pm 1$, positive for $|u| < 1$, and negative for $|u| > 1$. Hence $g$ has a maximum $g(1) = \frac{1}{2}$ and a minimum $g(-1) = -\frac{1}{2}$. Returning to $x$, $f$ has maximum $\frac{1}{2}$ at $x = e$ and minimum $-\frac{1}{2}$ at $x = \frac{1}{e}$.

(c) By the Fundamental Theorem of Calculus, $F'(x) = f(x)$, so
$$F'(\sqrt{e}) = f(\sqrt{e}) = \frac{\frac{1}{2}}{1 + \frac{1}{4}} = \frac{2}{5}.$$

$$\boxed{\text{(a) both limits } 0 \qquad \text{(b) max } \tfrac{1}{2} \text{ at } x=e, \text{ min } -\tfrac{1}{2} \text{ at } x=\tfrac{1}{e} \qquad \text{(c) } F'(\sqrt{e}) = \tfrac{2}{5}}$$

