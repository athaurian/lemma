---
id: "dm1-notes-mcs-mit-c0111-q023"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 23
question_label: "4.23"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "predicate-logic"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q023.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 134-135)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Five basic properties of binary relations $R: A \to B$ are:

1. $R$ is a surjection $[\ge 1\ \text{in}]$
2. $R$ is an injection $[\le 1\ \text{in}]$
3. $R$ is a function $[\le 1\ \text{out}]$
4. $R$ is total $[\ge 1\ \text{out}]$
5. $R$ is empty $[= 0\ \text{out}]$

Below are some assertions about $R$. For each assertion, indicate all the properties above that the relation $R$ must have. For example, the first assertion impllies that $R$ is a total surjection. Variables $a, a_1, \ldots$ range over $A$ and $b, b_1, \ldots$ range over $B$.

(a) $\forall a\, \forall b\colon a \mathrel{R} b$.

(b) $\text{NOT}(\forall a\, \forall b\colon a \mathrel{R} b)$.

(c) $\forall a\, \forall b\colon \text{NOT}(a \mathrel{R} b)$.

(d) $\forall a\, \exists b\colon a \mathrel{R} b$.

(e) $\forall b\, \exists a\colon a \mathrel{R} b$.

(f) $R$ is a bijection.

(g) $\forall a\, \exists b_1\, \bigl(a \mathrel{R} b_1 \land \forall b\colon a \mathrel{R} b \implies b = b_1\bigr)$.

(h) $\forall a, b\colon a \mathrel{R} b \text{ OR } a \ne b$.

(i) $\forall b_1, b_2, a\colon (a \mathrel{R} b_1 \text{ AND } a \mathrel{R} b_2) \implies b_1 = b_2$.

(j) $\forall a_1, a_2, b\colon (a_1 \mathrel{R} b \text{ AND } a_2 \mathrel{R} b) \implies a_1 = a_2$.

(k) $\forall a_1, a_2, b_1, b_2\colon (a_1 \mathrel{R} b_1 \text{ AND } a_2 \mathrel{R} b_2 \text{ AND } a_1 \ne a_2) \implies b_1 \ne b_2$.

(l) $\forall a_1, a_2, b_1, b_2\colon (a_1 \mathrel{R} b_1 \text{ AND } a_2 \mathrel{R} b_2 \text{ AND } b_1 \ne b_2) \implies a_1 \ne a_2$.

## Hint

Rewrite each assertion as an arrow condition. For example, (d) says every $a$ has an arrow out (total), and (e) says every $b$ has an arrow in (surjective). For the others, ask what the assertion forbids: two arrows out of one element, two arrows into one element, no arrows at all.

## Solution

(a) Every pair is related, so every $a$ has an arrow out and every $b$ has an arrow in: surjection and total. (It need not be a function or injection when $A$ has more than one element.)

(b) This only says not all pairs are related. No property is forced.

(c) No pair is related, so the relation is empty. Vacuously it is also a function and an injection.

(d) Every $a$ has an arrow out: total.

(e) Every $b$ has an arrow in: surjection.

(f) A bijection is a total injective function, so all four of surjection, injection, function and total.

(g) Every $a$ has exactly one arrow out: function and total.

(h) For $a = b$ this says $a \mathrel{R} a$, that is, $R$ contains the identity. None of the five properties is forced.

(i) Two arrows out of the same $a$ with different targets would violate the assertion, so each $a$ has at most one arrow out: function.

(j) No element $b$ receives two arrows: injection.

(k) Two pairs with different sources have different targets, equivalently no target receives two arrows: injection.

(l) Two pairs with different targets have different sources, equivalently no source sends two arrows: function.

## Rubric Notes

(No rubric exists for this unit.)
