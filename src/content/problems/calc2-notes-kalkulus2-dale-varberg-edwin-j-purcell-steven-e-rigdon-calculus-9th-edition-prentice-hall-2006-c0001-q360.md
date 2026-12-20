---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q360"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x) = \dfrac{ax + b}{cx - a}$. Show that $f(f(x)) = x$, provided $a^2 + bc \ne 0$ and $x \ne a/c$.

## Hint

Substitute the formula for $f(x)$ into $f$ itself and combine the resulting fractions over a common denominator.

## Solution

$$f(f(x)) = \frac{a\dfrac{ax + b}{cx - a} + b}{c\dfrac{ax + b}{cx - a} - a} = \frac{a(ax + b) + b(cx - a)}{c(ax + b) - a(cx - a)} = \frac{(a^2 + bc)x + ab - ab}{(ac - ac)x + bc + a^2} = \frac{(a^2 + bc)x}{a^2 + bc} = x.$$

The condition $a^2 + bc \ne 0$ makes the cancellation legal and also guarantees that $f(x) \ne a/c$, so the inner value always lies in the domain of $f$. The restriction $x \ne a/c$ keeps $f(x)$ itself defined.
