---
id: "calc1-notes-varberg-calculus-c0268-q250"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 81
question_label: "81"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
---

## Problem

Suppose that $f$ is continuous on $[a,b]$.

(a) Let $G(x) = \int_a^x f(t)\,dt$. Show that $G$ is continuous on $[a,b]$.

(b) Let $F(x)$ be any antiderivative of $f$ on $[a,b]$. Show that $F$ is continuous on $[a,b]$.

## Hint

For (a) bound $|G(x+h)-G(x)| = \left|\int_x^{x+h} f(t)\,dt\right|$ by the maximum of $|f|$ times $|h|$. For (b) use $F = G + C$.

## Solution

(a) Because $f$ is continuous on the closed interval, there is $M$ with $|f(t)| \le M$ there. For $x$ and $x+h$ in $[a,b]$,

$$\left|G(x+h)-G(x)\right| = \left|\int_x^{x+h}f(t)\,dt\right| \le M|h|.$$

As $h \to 0$ the right side tends to $0$, so $G$ is continuous.

(b) By the Second Fundamental Theorem of Calculus, $F(x) = G(x)+C$ for a constant $C$. Since $G$ is continuous, so is $F$.
