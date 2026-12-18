---
id: dm1-notes-rosen-discrete-math-8e-c0354-q004
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 4
question_label: '4'
points: null
language: en
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 350)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q003
---

## Problem

Let $P(n)$ be the statement that $1^3 + 2^3 + \cdots + n^3 = \left(\dfrac{n(n+1)}{2}\right)^2$ for the positive integer $n$.

a) What is the statement $P(1)$?

b) Show that $P(1)$ is true, completing the basis step of the proof of $P(n)$ for all positive integers $n$.

c) What is the inductive hypothesis of a proof that $P(n)$ is true for all positive integers $n$?

d) What do you need to prove in the inductive step of a proof that $P(n)$ is true for all positive integers $n$?

e) Complete the inductive step of a proof that $P(n)$ is true for all positive integers $n$, identifying where you use the inductive hypothesis.

f) Explain why these steps show that this formula is true whenever $n$ is a positive integer.

## Hint

Same template as Exercise 3. In the inductive step use $(k(k+1)/2)^2 + (k+1)^3 = ((k+1)(k+2)/2)^2$.

## Solution

**a)** $P(1)$ is the statement $1^3 = \left(\dfrac{1 \cdot 2}{2}\right)^2$.

**b)** Both sides equal $1$, so $P(1)$ is true and the basis step is complete.

**c)** The inductive hypothesis is: assume $P(k)$ is true for an arbitrary positive integer $k$, that is,
$$1^3 + 2^3 + \cdots + k^3 = \left(\frac{k(k+1)}{2}\right)^2.$$

**d)** One must show $P(k+1)$, that is,
$$1^3 + 2^3 + \cdots + k^3 + (k+1)^3 = \left(\frac{(k+1)(k+2)}{2}\right)^2.$$

**e)** Using the inductive hypothesis (IH) in the first equality,
$$1^3 + \cdots + k^3 + (k+1)^3 \stackrel{\mathrm{IH}}{=} \left(\frac{k(k+1)}{2}\right)^2 + (k+1)^3 = \frac{(k+1)^2}{4}\bigl(k^2 + 4(k+1)\bigr) = \frac{(k+1)^2(k+2)^2}{4},$$
because $k^2 + 4k + 4 = (k+2)^2$. The last expression is $\left(\dfrac{(k+1)(k+2)}{2}\right)^2$, that is, $P(k+1)$. This completes the inductive step.

**f)** With $P(1)$ proved and $P(k) \to P(k+1)$ proved for all positive integers $k$, the principle of mathematical induction gives $P(n)$ for every positive integer $n$.
