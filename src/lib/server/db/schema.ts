import { relations } from 'drizzle-orm/relations';
import { pgTable, serial, varchar, text, integer, boolean, primaryKey } from 'drizzle-orm/pg-core';

export const languages = pgTable('languages', {
    id: varchar('id', { length: 255 }).primaryKey(),
    title: varchar('title', { length: 255 }).notNull(),
    code: varchar('code', { length: 255 }).notNull(),
    iconCode: varchar('icon_code', { length: 255 }).notNull().default("material-symbols:code")
});

export const difficulties = pgTable('difficulties', {
    id: varchar('id', { length: 255 }).primaryKey(),
    title: varchar('title', { length: 255 }).notNull(),
    level: integer('level').notNull().default(0),
    color: varchar('color').notNull().default("blue"),
});

export const questions = pgTable('questions', {
    id: serial('id').primaryKey(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description').notNull(),
    codeSnippet: text('code_snippet'),
    totalAttempts: integer('total_attempts').default(0).notNull(),
    correctAttempts: integer('correct_attempts').default(0).notNull(),
    languageId: varchar('language_id', { length: 255 })
        .notNull()
        .references(() => languages.id),
    difficultyId: varchar('difficulty_id', { length: 255 })
        .notNull()
        .references(() => difficulties.id),
    explanation: text('explanation'),
    slug: varchar('slug', { length: 255 }).notNull().unique()
});

export const choices = pgTable('choices', {
    id: serial('id').primaryKey(),
    questionId: integer('question_id')
        .notNull()
        .references(() => questions.id),
    choiceText: text('choice_text').notNull(),
    isCorrect: boolean('is_correct').default(false).notNull()
});

export const quizzes = pgTable('quizzes', {
    id: serial('id').primaryKey(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    languageId: varchar('language_id', { length: 255 }).references(() => languages.id),
    difficultyId: varchar('difficulty_id', { length: 255 }).references(() => difficulties.id),
    slug: varchar('slug', { length: 255 }).notNull().unique()
});

export const quizQuestionConnections = pgTable(
    'quiz_question_connections',
    {
        quizId: integer('quiz_id')
            .notNull()
            .references(() => quizzes.id),
        questionId: integer('question_id')
            .notNull()
            .references(() => questions.id)
    },
    (table) => [primaryKey({ columns: [table.quizId, table.questionId] })]
);

// ==========================================
// DRIZZLE RELATIONS (For Nested Queries)
// ==========================================

export const languagesRelations = relations(languages, ({ many }) => ({
    questions: many(questions),
    quizzes: many(quizzes)
}));

export const difficultiesRelations = relations(difficulties, ({ many }) => ({
    questions: many(questions),
    quizzes: many(quizzes)
}));

export const questionsRelations = relations(questions, ({ one, many }) => ({
    // A question belongs to ONE language and ONE difficulty
    language: one(languages, {
        fields: [questions.languageId],
        references: [languages.id]
    }),
    difficulty: one(difficulties, {
        fields: [questions.difficultyId],
        references: [difficulties.id]
    }),
    // A question has MANY choices and MANY connections to quizzes
    choices: many(choices),
    quizQuestionConnections: many(quizQuestionConnections)
}));

export const choicesRelations = relations(choices, ({ one }) => ({
    // A choice belongs to ONE question
    question: one(questions, {
        fields: [choices.questionId],
        references: [questions.id]
    })
}));

export const quizzesRelations = relations(quizzes, ({ one, many }) => ({
    // A quiz belongs to ONE language and ONE difficulty
    language: one(languages, {
        fields: [quizzes.languageId],
        references: [languages.id]
    }),
    difficulty: one(difficulties, {
        fields: [quizzes.difficultyId],
        references: [difficulties.id]
    }),
    // A quiz has MANY connections to questions
    quizQuestionConnections: many(quizQuestionConnections)
}));

// The Many-to-Many Join Table
export const quizQuestionConnectionsRelations = relations(quizQuestionConnections, ({ one }) => ({
    quiz: one(quizzes, {
        fields: [quizQuestionConnections.quizId],
        references: [quizzes.id]
    }),
    question: one(questions, {
        fields: [quizQuestionConnections.questionId],
        references: [questions.id]
    })
}));
