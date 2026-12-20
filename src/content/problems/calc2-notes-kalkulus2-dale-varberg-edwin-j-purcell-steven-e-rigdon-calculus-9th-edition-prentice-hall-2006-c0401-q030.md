---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q030"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 77
question_label: "7.2 Exercise 77"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the error in the following "proof" that $0 = 1$. In $\int (1/t)\,dt$, set $u = 1/t$ and $dv = dt$. Then $du = -t^{-2}dt$ and $v = t$. Integration by parts gives

$$\int (1/t)\,dt = 1 - \int (-1/t)\,dt$$

or $0 = 1$.

## Hint

An indefinite integral is a family of functions differing by a constant. What happens to that constant when you cancel the integral on both sides?

## Solution

With $u = 1/t$ and $dv = dt$ we have $du = -t^{-2}dt$ and $v = t$, so integration by parts gives

$$\int \frac{1}{t}\,dt = \frac{1}{t}\cdot t - \int t\left(-\frac{1}{t^2}\right)dt = 1 + \int \frac{1}{t}\,dt.$$

This is a true identity: the antiderivatives on both sides agree up to an additive constant, since $1$ is a constant and $\frac{d}{dt}(1) = 0$. The "proof" then treats the two indefinite integrals as one and the same number and subtracts them, concluding $0 = 1$.

The error is the cancellation of indefinite integrals: $\int \frac{1}{t}dt$ denotes an arbitrary antiderivative, and the two occurrences may differ by a constant. The correct conclusion from the computation is

$$\int \frac{1}{t}\,dt = 1 + \int \frac{1}{t}\,dt \quad \text{up to an additive constant,}$$

that is, $0 = 1$ only "up to a constant of integration". So no contradiction follows.

$$\boxed{\text{The error is dropping the constant of integration and cancelling indefinite integrals.}}$$

