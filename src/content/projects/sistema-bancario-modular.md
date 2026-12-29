---
title: "Modular Banking System"
description: "Assignment for Modular Programming, a course at PUC-Rio"
publishDate: 2026-12-20
category: "Backend Development"
featured: true
status: "completed"
technologies:
  - TBD
logo: ../../assets/images/sistema-bancario-modular-logo.svg
spread: ../../assets/projects/sistema-bancario-modular/spread.png
order: 4
---

<!-- Rewrite each section following `docs/CONTENT_GUIDE.md`. -->

## Overview

The Modular Banking System (SistemaBancarioModular) is a console-based banking application written in C for the Modular Programming course (INF1040) at PUC-Rio. Developed in a five-person team, the project simulates core digital banking operations—customer registration, authentication, account management, financial transactions, and history tracking—strictly applying modular programming principles without external databases or frameworks.

## Problem

In foundational systems courses, software often devolves into monolithic files with tightly coupled logic and exposed global state, making maintenance and testing fragile. The challenge was to model relational banking entities and enforce strict business rules (unique CPFs, authentication, positive amounts, non-negative balances, and referential integrity) in pure C while keeping every module isolated, cohesive, and independently testable.

## Solution

We architected a console application divided into four independent modules exposing clean public interfaces via header files (.h):

Customer Management (clientes): Registration with unique CPF validation, case-sensitive login via CPF and password (returning IDs by pointer without leaking which field failed), ID lookup, and listing without exposing passwords.

Account Management (contas): Opening checking (corrente) or savings (poupanca) accounts linked to validated customers, querying balances, updating balances with a final negative-balance guard, and listing accounts per customer.

Transactions (transacoes): Deposits, withdrawals with balance verification, transfers between distinct accounts (validating both endpoints and source balance), and full transaction history output.

Main Orchestrator (main.c): Interactive console menus, initialization, and clean shutdown with zero embedded business rules.

## Architecture

The system strictly follows Abstract Data Type (ADT) encapsulation in C, compiling portably with GCC without proprietary flags:

Static Encapsulation: Fixed-size arrays (MAX_CLIENTES = 50, MAX_CONTAS = 150, MAX_TRANSACOES = 300) and counters are declared static inside their respective .c files. No module can directly access another module's memory.

Relational Integrity in Memory: Structs (Cliente, Conta, Transacao) emulate primary and foreign key relationships (1:N between customers and accounts, and accounts and transactions, plus id_conta_destino for transfers) enforced purely via public interface calls.

File Persistence: All encapsulated module states are loaded from plain-text files (clientes.txt, contas.txt, transacoes.txt) at startup and saved upon clean exit.

Clear Dependency Graph: main delegates to all three domain modules; contas calls clientes (buscar_cliente()); transacoes calls contas (consultar_saldo(), atualiza_saldo()).

## Implementation

Implementing relational invariants strictly through return-code contracts (0 for success, -1 for failure) and pointer output parameters required disciplined interface design. A central challenge was preserving encapsulation during multi-step operations like transferir(), ensuring both accounts were verified and balances checked solely through consultar_saldo() and updated via atualiza_saldo(). We also defined and automated a 13-case test suite (CT-01 through CT-13) covering happy paths and edge cases such as duplicate CPFs, invalid logins, insufficient funds, and self-transfers.

## Results

The final system delivers a portable, strictly encapsulated C codebase backed by automated unit/integration test cases verifying business rules and status codes. This project solidified my understanding of low-level software architecture, strict ADT encapsulation, pointer-based API contracts, and structured team engineering.
