---
id: "dm1-notes-mcs-mit-c0111-q029"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 29
question_label: "4.29"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 137-139)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The language of sets and relations may seem remote from the practical world of programming, but in fact there is a close connection to relational databases, a very popular software application building block implemented by such software packages as MySQL. This problem explores the connection by considering how to manipulate and analyze a large data set using operators over sets and relations. Systems like MySQL are able to execute very similar high-level instructions efficiently on standard computer hardware, which helps programmers focus on high-level design.

Consider a basic Web search engine, which stores information on Web pages and processes queries to find pages satisfying conditions provided by users. At a high level, we can formalize the key information as:

- A set $P$ of pages that the search engine knows about
- A binary relation $L$ (for link) over pages, defined such that $p_1 \mathrel{L} p_2$ iff page $p_1$ links to $p_2$
- A set $E$ of endorsers, people who have recorded their opinions about which pages are high-quality
- A binary relation $R$ (for recommends) between endorsers and pages, such that $e \mathrel{R} p$ iff person $e$ has recommended page $p$
- A set $W$ of words that may appear on pages
- A binary relation $M$ (for mentions) between pages and words, where $p \mathrel{M} w$ iff word $w$ appears on page $p$

Each part of this problem describes an intuitive, informal query over the data, and your job is to produce a single expression using the standard set and relation operators, such that the expression can be interpreted as answering the query correctly, for any data set. Your answers should use only the set and relation symbols given above, in addition to terms standing for constant elements of $E$ or $W$, plus the following operators introduced in the text:

- set union $\cup$.
- set intersection $\cap$.
- set difference $-$.
- relational image---for example, $R(A)$ for some set $A$, or $R(a)$ for some specific element $a$.
- relational inverse $^{-1}$.
- ... and one extra: relational composition which generalizes composition of functions
$$a \mathrel{(R \circ S)} c \triangleq \exists b \in B\colon (a \mathrel{S} b) \text{ AND } (b \mathrel{R} c).$$
In other words, $a$ is related to $c$ in $R \circ S$ if starting at $a$ you can follow an $S$ arrow to the start of an $R$ arrow and then follow the $R$ arrow to get to $c$.

Here is one worked example to get you started:

- Search description: The set of pages containing the word "logic"
- Solution expression: $M^{-1}(\text{“logic”})$

Find similar solutions for each of the following searches:

(a) The set of pages containing the word "logic" but not the word "predicate"

(b) The set of pages containing the word "set" that have been recommended by "Meyer"

(c) The set of endorsers who have recommended pages containing the word "algebra"

(d) The relation that relates endorser $e$ and word $w$ iff $e$ has recommended a page containing $w$

(e) The set of pages that have at least one incoming or outgoing link

(f) The relation that relates word $w$ and page $p$ iff $w$ appears on a page that links to $p$

(g) The relation that relates word $w$ and endorser $e$ iff $w$ appears on a page that links to a page that $e$ recommends

(h) The relation that relates pages $p_1$ and $p_2$ iff $p_2$ can be reached from $p_1$ by following a sequence of exactly 3 links

## Hint

Read each query as a chain of relations, from the object on the left to the object on the right, and remember that $X^{-1}$ reverses a relation. The composition $R \circ S$ applies $S$ first and then $R$.

## Solution

(a) $\boxed{M^{-1}(\text{“logic”}) - M^{-1}(\text{“predicate”})}$. The pages mentioning each word, with the second set removed.

(b) $\boxed{M^{-1}(\text{“set”}) \cap R(\text{“Meyer”})}$. The pages containing "set", intersected with the pages Meyer recommended.

(c) $\boxed{R^{-1}\bigl(M^{-1}(\text{“algebra”})\bigr)}$. First the pages containing "algebra", then the endorsers who recommended one of them.

(d) $\boxed{M \circ R}$. Indeed $e \mathrel{(M \circ R)} w$ iff for some page $p$, $e \mathrel{R} p$ and $p \mathrel{M} w$.

(e) $\boxed{L(P) \cup L^{-1}(P)}$. Here $L(P)$ is the set of pages with an outgoing link, and $L^{-1}(P)$ the set of pages with an incoming link.

(f) $\boxed{L \circ M^{-1}}$. Indeed $w \mathrel{(L \circ M^{-1})} p$ iff for some page $q$, $w \mathrel{M^{-1}} q$ (that is, $q \mathrel{M} w$) and $q \mathrel{L} p$.

(g) $\boxed{R^{-1} \circ (L \circ M^{-1})}$, or equivalently $(R^{-1} \circ L) \circ M^{-1}$. Here $w \mathrel{(L \circ M^{-1})} p_2$ iff $w$ appears on a page linking to $p_2$, and $p_2 \mathrel{R^{-1}} e$ iff $e$ recommends $p_2$.

(h) $\boxed{L \circ L \circ L}$. Each composition follows one link, and composition is associative, so three copies give exactly three links.

## Rubric Notes

(No rubric exists for this unit.)
