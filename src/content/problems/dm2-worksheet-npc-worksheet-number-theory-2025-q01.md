---
id: "dm2-worksheet-npc-worksheet-number-theory-2025-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet: Number Theory (Discrete Mathematics 2)"
paper_slug: "dm2-worksheet-npc-worksheet-number-theory-2025"
question_number: 1
question_label: "1-11"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Worksheet Number Theory - 2025.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The 11 numbered terms share one prompt and are kept as parts of a single entry."
  - "The Definition and Example columns are empty in the source. The solution fills them."
  - "The worksheet prints no academic year or term. The PDF metadata date is 2025-02-11."
---

## Problem

Write your understanding of the terms below (fill in the Definition and Example columns).

| No | Term/Theory | Definition | Example |
| --- | --- | --- | --- |
| 1 | $a$ divides $b$ ($a \mid b$) | | |
| 2 | $a$ is a factor of $b$ | | |
| 3 | $a$ is a multiple of $b$ | | |
| 4 | Prime Number | | |
| 5 | Composite Number | | |
| 6 | Fundamental Theorem of Arithmetic | | |
| 7 | Division Algorithm ($a = dq + r$) | | |
| 8 | GCD and how to find it? | | |
| 9 | LCM and how to find it? | | |
| 10 | $a \bmod m$ | | |
| 11 | $a \equiv b \pmod{m}$ | | |

## Hint

Give each term a precise definition with quantified variables, then attach one small concrete example.

## Solution

### Divisibility

1. **$a$ divides $b$, written $a \mid b$.** An integer $k$ satisfies $b = ak$. Example: $3 \mid 12$ because $12 = 3 \cdot 4$.
2. **$a$ is a factor of $b$.** Same relation: $a$ is a factor (divisor) of $b$ when $b = ak$ for an integer $k$. Example: $5$ is a factor of $30$.
3. **$a$ is a multiple of $b$.** An integer $k$ satisfies $a = bk$. Example: $30$ is a multiple of $5$.

### Primes and factorization

4. **Prime Number.** An integer $p > 1$ whose only positive divisors are $1$ and $p$. Example: $7$.
5. **Composite Number.** An integer $n > 1$ that is not prime, so $n = ab$ with integers $1 < a, b < n$. Example: $12 = 3 \cdot 4$.
6. **Fundamental Theorem of Arithmetic.** Every integer $n > 1$ factors as a product of primes, uniquely up to order. Example: $360 = 2^3 \cdot 3^2 \cdot 5$.

### Division, gcd and lcm

7. **Division Algorithm ($a = dq + r$).** For integers $a$ and $d \neq 0$, unique integers $q$ and $r$ satisfy $a = dq + r$ with $0 \le r < |d|$. Example: $17 = 5 \cdot 3 + 2$, so $q = 3$ and $r = 2$.
8. **GCD and how to find it.** The greatest common divisor $\gcd(a,b)$ is the largest positive integer dividing both $a$ and $b$. Find it with the Euclidean algorithm: $\gcd(a,b) = \gcd(b, a \bmod b)$ until the remainder is $0$. Example: $\gcd(48,18) = \gcd(18,12) = \gcd(12,6) = 6$.
9. **LCM and how to find it.** The least common multiple $\operatorname{lcm}(a,b)$ is the smallest positive integer divisible by both $a$ and $b$. Take each prime to its highest exponent from the factorizations, or use $\operatorname{lcm}(a,b) = ab / \gcd(a,b)$. Example: $\operatorname{lcm}(4,6) = 12$.

### Modular arithmetic

10. **$a \bmod m$.** For $m > 0$, the remainder $r$ with $0 \le r < m$ in $a = mq + r$. Example: $17 \bmod 5 = 2$.
11. **$a \equiv b \pmod m$.** The congruence $m \mid (a - b)$. Equivalently, $a$ and $b$ have the same remainder on division by $m$. Example: $17 \equiv 2 \pmod 5$.
