---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q198"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Answered True in the standard textbook sense that F' = f wherever f is continuous. At points where f is discontinuous, F may fail to be differentiable."
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

If $F(x)$ is the CDF of a continuous random variable $X$, then $F'(x)$ is equal to the PDF $f(x)$.

## Hint

Differentiate $F(x) = \int_{-\infty}^x f(t)\, dt$ with the Fundamental Theorem of Calculus.

## Solution

For a continuous random variable with density $f$,

$$F(x) = P(X \le x) = \int_{-\infty}^x f(t)\, dt.$$

At every point where $f$ is continuous, the Fundamental Theorem of Calculus gives

$$F'(x) = f(x).$$

Since $F$ is defined as the integral of $f$, it is differentiable wherever $f$ is continuous. The points where $f$ is discontinuous form a set of measure zero, and the PDF is only determined up to its values on such a set, so $F' = f$ as functions.

$$\boxed{\text{True}}$$
