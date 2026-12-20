---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q311"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q311.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

It costs the ABC Company $400 + 5\sqrt{x(x - 4)}$ dollars to make $x$ toy stoves that sell for \$6 each.

(a) Find a formula for $P(x)$, the total profit in making $x$ stoves.

(b) Evaluate $P(200)$ and $P(1000)$.

(c) How many stoves does ABC have to make to just break even?

## Hint

Profit is revenue minus cost, $P(x) = 6x - \left(400 + 5\sqrt{x(x - 4)}\right)$. For break-even, solve $P(x) = 0$ and discard any root that does not satisfy the original equation.

## Solution

(a) Revenue is $6x$ dollars and cost is $400 + 5\sqrt{x(x - 4)}$ dollars, so

$$P(x) = 6x - 400 - 5\sqrt{x(x - 4)}$$

  with $x \ge 4$ (or $x = 0$), the natural domain of the cost function.

(b) $P(200) = 1200 - 400 - 5\sqrt{200 \cdot 196} = 800 - 5\sqrt{39200} \approx 800 - 989.95 = -189.95$, a loss of about \$190.
  $P(1000) = 6000 - 400 - 5\sqrt{1000 \cdot 996} = 5600 - 5\sqrt{996000} \approx 5600 - 4989.99 = 610.01$, a profit of about \$610.

(c) Set $P(x) = 0$, that is $6x - 400 = 5\sqrt{x(x - 4)}$. Squaring gives

$$(6x - 400)^{2} = 25x(x - 4) \iff 36x^{2} - 4800x + 160000 = 25x^{2} - 100x \iff 11x^{2} - 4700x + 160000 = 0$$

  The quadratic formula gives $x = \frac{4700 \pm \sqrt{15050000}}{22}$, so $x \approx 37.30$ or $x \approx 389.97$. The first root does not satisfy $6x - 400 \ge 0$ (it came from squaring), so the company breaks even at $x \approx 389.97$, that is, at about $390$ stoves.
