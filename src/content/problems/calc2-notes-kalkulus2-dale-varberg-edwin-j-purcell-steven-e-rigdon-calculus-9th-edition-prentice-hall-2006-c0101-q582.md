---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q582
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 82
question_label: '82'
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
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 134 / book p. 125)"
has_diagram: false
---

## Problem

Suppose that $f$ is a differentiable function.

(a) Find $\dfrac{d}{dx}f(f(x))$.

(b) Find $\dfrac{d}{dx}f(f(f(x)))$.

(c) Let $f^{[n]}$ denote the function defined as follows: $f^{[1]} = f$ and $f^{[n]} = f \circ f^{[n-1]}$ for $n \ge 2$. Thus $f^{[2]} = f \circ f$, $f^{[3]} = f \circ f \circ f$, etc. Based on your results from parts (a) and (b), make a conjecture regarding $\dfrac{d}{dx}f^{[n]}$. Prove your conjecture.

## Hint

Each application of $f$ contributes one factor $f'$ evaluated at the inner function. For the induction step write $f^{[n+1]} = f \circ f^{[n]}$.

## Solution

(a) By the Chain Rule,

$$\frac{d}{dx}f(f(x)) = f'(f(x)) \cdot f'(x).$$

(b) Apply the Chain Rule twice more:

$$\frac{d}{dx}f(f(f(x))) = f'(f(f(x))) \cdot f'(f(x)) \cdot f'(x).$$

(c) Conjecture:

$$\frac{d}{dx}f^{[n]}(x) = f'(f^{[n-1]}(x)) \cdot f'(f^{[n-2]}(x)) \cdots f'(f(x)) \cdot f'(x).$$

Proof by induction on $n$. For $n = 1$ the statement is $D_x f(x) = f'(x)$, which is true. Assume it holds for $n$. Since $f^{[n+1]} = f \circ f^{[n]}$, the Chain Rule gives

$$\frac{d}{dx}f^{[n+1]}(x) = f'(f^{[n]}(x)) \cdot \frac{d}{dx}f^{[n]}(x).$$

Inserting the induction hypothesis,

$$\frac{d}{dx}f^{[n+1]}(x) = f'(f^{[n]}(x)) \cdot f'(f^{[n-1]}(x)) \cdots f'(x),$$

which is the statement for $n + 1$. Therefore the formula holds for every $n \ge 1$.
