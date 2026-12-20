---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q365
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 69
question_label: '69'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 187 / book p. 178)
has_diagram: false
---

## Problem

The arithmetic mean of the numbers $a$ and $b$ is $(a + b)/2$, and the geometric mean of two positive numbers $a$ and $b$ is $\sqrt{ab}$. Suppose that $a > 0$ and $b > 0$.

(a) Show that $\sqrt{ab} \le (a + b)/2$ holds by squaring both sides and simplifying.

(b) Use calculus to show that $\sqrt{ab} \le (a + b)/2$. Hint: Consider $a$ to be fixed. Square both sides of the inequality and divide through by $b$. Define the function $F(b) = (a + b)^{2}/4b$. Show that $F$ has its minimum at $a$.

(c) The geometric mean of three positive numbers $a$, $b$, and $c$ is $(abc)^{1/3}$. Show that the analogous inequality holds:

$$(abc)^{1/3} \le \frac{a + b + c}{3}$$

Hint: Consider $a$ and $c$ to be fixed and define $F(b) = (a + b + c)^{3}/27b$. Show that $F$ has a minimum at $b = (a + c)/2$ and that this minimum is $[(a + c)/2]^{2}$. Then use the previous problem to show that $ac \le [(a+c)/2]^{2}$.

## Hint

For each part, reduce the inequality to a statement about a function's minimum.

## Solution

(a) Both sides are non-negative, so the inequality is equivalent to

$$ab \le \frac{(a + b)^{2}}{4} \iff 4ab \le a^{2} + 2ab + b^{2} \iff 0 \le (a - b)^{2},$$

which is true.

(b) Fix $a > 0$. Since $b > 0$, squaring and dividing by $b$ is legitimate:

$$\sqrt{ab} \le \frac{a + b}{2} \iff a \le \frac{(a + b)^{2}}{4b} = F(b).$$

$$F'(b) = \frac{2(a + b)\cdot 4b - 4(a + b)^{2}}{16b^{2}} = \frac{(a + b)(b - a)}{4b^{2}}.$$

So $F'(b) < 0$ for $b < a$ and $F'(b) > 0$ for $b > a$: $F$ has its minimum at $b = a$, and

$$F(a) = \frac{(2a)^{2}}{4a} = a.$$

Hence $a \le F(b)$ for all $b > 0$, which proves $\sqrt{ab} \le (a + b)/2$.

(c) Fix $a > 0$ and $c > 0$ and define

$$F(b) = \frac{(a + b + c)^{3}}{27b}.$$

The inequality $(abc)^{1/3} \le \frac{a+b+c}{3}$ is equivalent (cubing both sides) to

$$ac \le \frac{(a + b + c)^{3}}{27b} = F(b).$$

$$F'(b) = \frac{3(a + b + c)^{2}\cdot 27b - 27(a + b + c)^{3}}{(27b)^{2}} = \frac{(a + b + c)^{2}(2b - a - c)}{27b^{2}}.$$

So $F$ is decreasing for $b < \frac{a + c}{2}$ and increasing for $b > \frac{a + c}{2}$: its minimum is at $b = \frac{a + c}{2}$, and

$$F\left(\frac{a+c}{2}\right) = \frac{\left(\frac{3(a+c)}{2}\right)^{3}}{27\cdot\frac{a+c}{2}} = \frac{27(a+c)^{3}/8}{27(a+c)/2} = \left(\frac{a+c}{2}\right)^{2}.$$

By part (b), applied to $a$ and $c$,

$$ac \le \left(\frac{a+c}{2}\right)^{2} = F\left(\frac{a+c}{2}\right) \le F(b).$$

Therefore $abc \le \frac{(a+b+c)^{3}}{27}$ and $(abc)^{1/3} \le \frac{a+b+c}{3}$.
