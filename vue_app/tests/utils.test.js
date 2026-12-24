import { patterns } from "@/utils/patterns";
import { describe, expect, it } from "vitest";

describe("Regex Pattern Validation Test", () => {
    describe('Name Validation', () => {
        it('should accept valid names', () => {
            expect(patterns.name.test('Nayan')).toBe(true);
            expect(patterns.name.test('Nayan Malviya')).toBe(true);
        });

        it('should reject invalid names', () => {
            expect(patterns.name.test('Nayan123')).toBe(false);
            expect(patterns.name.test('Nayan.')).toBe(false);
            expect(patterns.name.test('Nayan@')).toBe(false);
            expect(patterns.name.test('')).toBe(false);
        });
    });



    describe('Email Validation', () => {
        it('should accept valid emails', () => {
            expect(patterns.email.test('abc@email.com')).toBe(true);
            expect(patterns.email.test('nayanmalviya.air1@yahoo.com')).toBe(true);
            expect(patterns.email.test('test123@gmail.in')).toBe(true);
            expect(patterns.email.test('user.name@gmail.com')).toBe(true);
        });

        it('should reject invalid emails', () => {
            expect(patterns.email.test('av$23')).toBe(false);
            expect(patterns.email.test('abc@gmail')).toBe(false);
            expect(patterns.email.test('abcgmail.com')).toBe(false);
            expect(patterns.email.test('abc@.com')).toBe(false);
            expect(patterns.email.test('abc@gmail.com ')).toBe(false);
            expect(patterns.email.test('')).toBe(false);
        });
    });

    describe('Password Validation', () => {
        it('should accept valid passwords', () => {
            expect(patterns.password.test('Nayan@123')).toBe(true);
            expect(patterns.password.test('Hello@123')).toBe(true);
            expect(patterns.password.test('Test@2026')).toBe(true);
            expect(patterns.password.test('Abcd@1234')).toBe(true);
        });

        it('should reject invalid passwords', () => {
            expect(patterns.password.test('nayan@123')).toBe(false);
            expect(patterns.password.test('NAYAN@123')).toBe(false);
            expect(patterns.password.test('Nayan1234')).toBe(false);
            expect(patterns.password.test('Nayan@')).toBe(false);
            expect(patterns.password.test('Ab@12')).toBe(false);
            expect(patterns.password.test('')).toBe(false);
        });
    });
})