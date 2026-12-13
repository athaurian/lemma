---
id: "dm1-notes-mcs-mit-c0111-q032"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 32
question_label: "4.32"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "predicate-logic"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q032.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 140-141)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Five assertions about a binary relation $R: A \to B$ are bulleted below. There are nine predicate formulas that express some of these assertions. Write the numbers of the formulas next to the assertions they express. For example, you should write "4" next to the last assertion, since formula (4) expresses the assertion that $R$ is the identity relation.

Variables $a, a_1, \ldots$ range over the domain $A$ and $b, b_1, \ldots$ range over the codomain $B$. More than one formula may express one assertion.

- $R$ is a surjection
- $R$ is an injection
- $R$ is a function
- $R$ is total
- $R$ is the identity relation.

1. $\forall b\colon \exists a\colon a \mathrel{R} b$.
2. $\forall a\colon \exists b\colon a \mathrel{R} b$.
3. $\forall a\colon a \mathrel{R} a$.
4. $\forall a, b\colon a \mathrel{R} b \text{ IFF } a = b$.
5. $\forall a, b\colon a \mathrel{R} b \text{ OR } a \ne b$.
6. $\forall b_1, b_2, a\colon (a \mathrel{R} b_1 \text{ AND } a \mathrel{R} b_2) \implies b_1 = b_2$.
7. $\forall a_1, a_2, b\colon (a_1 \mathrel{R} b \text{ AND } a_2 \mathrel{R} b) \implies a_1 = a_2$.
8. $\forall a_1, a_2, b_1, b_2\colon (a_1 \mathrel{R} b_1 \text{ AND } a_2 \mathrel{R} b_2 \text{ AND } a_1 \ne a_2) \implies b_1 \ne b_2$.
9. $\forall a_1, a_2, b_1, b_2\colon (a_1 \mathrel{R} b_1 \text{ AND } a_2 \mathrel{R} b_2 \text{ AND } b_1 \ne b_2) \implies a_1 \ne a_2$.

(b) Give an example of a relation $R$ that satisfies three of the properties surjection, injection, total, and function (you indicate which) but is not a bijection.

## Hint

Translate each formula into an arrow statement. For instance, (1) says every $b$ has an arrow in, and (6) says no $a$ has two arrows out.

## Solution

(a) The matching is:

- $R$ is a surjection: 1
- $R$ is an injection: 7, 8
- $R$ is a function: 6, 9
- $R$ is total: 2
- $R$ is the identity relation: 4

Formulas (3) and (5) both say that $R$ contains the identity relation ($a \mathrel{R} a$ for every $a$). That property is not one of the five assertions listed.

The reasons: (1) is exactly $[\ge 1\ \text{in}]$ and (2) exactly $[\ge 1\ \text{out}]$. Formulas (6) and (9) both say no element has two arrows out, and (7) and (8) both say no element receives two arrows. Formula (4) says $a \mathrel{R} b$ exactly when $a = b$, which is the identity relation.

(b) Let $A = \{0, 1\}$, $B = \{0\}$ and $\boxed{R = \{(0, 0), (1, 0)\}}$. Then $R$ is a function, total and surjective, three of the four properties, but it is not injective, so it is not a bijection.

## Rubric Notes

(No rubric exists for this unit.)
