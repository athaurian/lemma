---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q310"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q310.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

A plant has the capacity to produce from 0 to 100 computers per day. The daily overhead for the plant is \$5000, and the direct cost (labor and materials) of producing one computer is \$805. Write a formula for $T(x)$, the total cost of producing $x$ computers in one day, and also for the unit cost $u(x)$ (average cost per computer). What are the domains of these functions?

## Hint

The total cost is the fixed overhead plus the per-computer cost times the number of computers. The unit cost is the total cost divided by the number produced.

## Solution

The total cost of producing $x$ computers is the overhead plus \$805 per computer:

$$T(x) = 5000 + 805x$$

The unit cost is the average cost per computer:

$$u(x) = \frac{T(x)}{x} = \frac{5000}{x} + 805$$

Domain of $T$: since the plant can produce at most 100 computers per day, $0 \le x \le 100$.

Domain of $u$: the division by $x$ requires $x > 0$, so $0 < x \le 100$ (at $x = 0$ no average can be formed).

For example, $T(100) = 85500$ dollars and $u(100) = 855$ dollars per computer.
