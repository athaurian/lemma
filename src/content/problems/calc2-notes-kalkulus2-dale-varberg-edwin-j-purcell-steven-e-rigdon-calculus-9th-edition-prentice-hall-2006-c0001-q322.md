---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q322"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x + y) = f(x) + f(y)$ for all $x$ and $y$. Prove that there is a number $m$ such that $f(t) = mt$ for all rational numbers $t$. *Hint: First decide what $m$ has to be. Then proceed in steps, starting with $f(0) = 0$, $f(p) = mp$ for a natural number $p$, $f(1/p) = m/p$, and so on.*

## Hint

The only possible value is $m = f(1)$. Derive the formula for natural numbers, then integers, then reciprocals, then arbitrary rationals.

## Solution

Let $m = f(1)$. We show $f(t) = mt$ for every rational $t$.

The zero and additivity facts come first. Taking $x = y = 0$ gives $f(0) = f(0) + f(0)$, so $f(0) = 0$. Taking $y = -x$ gives $0 = f(0) = f(x) + f(-x)$, so $f(-x) = -f(x)$.

For every natural number $p$, induction gives $f(p) = mp$: $f(1) = m$ and $f(p + 1) = f(p) + f(1) = mp + m = m(p + 1)$. Together with $f(-x) = -f(x)$ and $f(0) = 0$, this gives $f(n) = mn$ for every integer $n$.

For reciprocals, since $p \cdot \frac{1}{p} = 1$,

$$m = f(1) = f\left(p\cdot\frac{1}{p}\right) = p\,f\left(\frac{1}{p}\right) \quad\Longrightarrow\quad f\left(\frac{1}{p}\right) = \frac{m}{p}$$

where the middle equality applies the natural-number case to the $p$-fold sum $\frac{1}{p} + \cdots + \frac{1}{p}$.

Finally, for a rational number $t = \frac{n}{p}$ with $n$ an integer and $p$ a natural number,

$$f\left(\frac{n}{p}\right) = f\left(n\cdot\frac{1}{p}\right) = n\,f\left(\frac{1}{p}\right) = n\cdot\frac{m}{p} = m\cdot\frac{n}{p} = mt$$

Hence $f(t) = mt$ for all rational numbers $t$, with $m = f(1)$.
