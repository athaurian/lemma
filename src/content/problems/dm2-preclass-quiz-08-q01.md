---
id: "dm2-preclass-quiz-08-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 08 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-08"
question_number: 1
question_label: "1"
points: 30
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "x=y"
  - "V"
  - "x=y"
  - "y=0.5x"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 08_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (30.00/30.00)."
  - "Guided fill-in with four answer boxes. The attempt entries were replaced by [Blank] placeholders and the accepted values are recorded in Rubric Notes."
  - "The source PDF draws the formulas as vector outlines. The statements were read from 220-600 DPI region renders and cross-checked against the tagged PDF's MathJax alt text."
  - "The connective box shows the attempt's literal input V with a green check; the displayed set is read as x != y or x = y, i.e. the whole set of integer pairs."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
  - "Printed item 2 ends with a closing parenthesis, a terminal period was added to match item 1."
---

## Problem

Lengkapi setiap bagian berikut terkait penutup (closure) masing-masing relasi yang diberikan.

1. Penutup refleksif dari $R_1 = \{(x,y) \in \mathbb{Z}\times\mathbb{Z} \mid x \neq y\}$ adalah $R_1 \cup S$, dengan $S = \{(x,y) \in \mathbb{Z}\times\mathbb{Z} \mid$ [Blank]$\}$. Penutup refleksif $R_1$ juga dapat dinyatakan dalam sebuah himpunan $\{(x,y) \in \mathbb{Z}\times\mathbb{Z} \mid x \neq y$ [Blank] [Blank]$\}$.

2. Penutup simetri dari $R = \{(x,y) \in \mathbb{Z}\times\mathbb{Z} \mid y = 2x\}$ dapat dinyatakan dalam sebuah himpunan $\{(x,y) \in \mathbb{Z}\times\mathbb{Z} \mid (y = 2x) \vee ($ [Blank] $)\}$. (Jika terdapat pecahan, tulils ke dalam format bilangan $a.b$).

## Hint

The reflexive closure adds exactly the diagonal pairs $(x,x)$ to a relation, and the symmetric closure adds exactly the inverse pairs $(y,x)$ for every $(x,y)$ already present.

## Solution

**Part 1.** A pair $(x,y)$ of integers is missing from $R_1$ exactly when $x = y$, so the reflexive closure is $R_1 \cup S$ with

$$S = \{(x,y) \in \mathbb{Z}\times\mathbb{Z} \mid x = y\}.$$

Every pair satisfies $x \neq y$ or $x = y$, so

$$\{(x,y) \in \mathbb{Z}\times\mathbb{Z} \mid x \neq y \vee x = y\} = \mathbb{Z}\times\mathbb{Z}.$$

**Part 2.** The symmetric closure of $R$ is $R \cup R^{-1}$. A pair $(x,y) \in R^{-1}$ means $(y,x) \in R$, that is $x = 2y$, which for integer pairs is the same as $y = 0.5x$. Hence

$$R \cup R^{-1} = \{(x,y) \in \mathbb{Z}\times\mathbb{Z} \mid (y = 2x) \vee (y = 0.5x)\}.$$

## Rubric Notes

Point weight printed in the source: 30.00, attempt scored 30.00/30.00 (Question 1, state Correct).

Accepted values in the review (every box carries a green check, in reading order):

| Blank | Value shown |
| --- | --- |
| Condition defining $S$ | x=y |
| Connective in the second set-builder | V (accepted attempt input). The expression reads $x \neq y \vee x = y$ |
| Second condition | x=y |
| Condition of the symmetric closure | y=0.5x |

The review prints no separate answer key for these boxes. All values were re-checked with Python: $R_1 \cup \Delta = \mathbb{Z}\times\mathbb{Z}$ and $R \cup R^{-1} = \{(x,y) \mid y = 2x \vee x = 2y\}$.
