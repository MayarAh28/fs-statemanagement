import { beforeEach, describe, expect, it, vi } from "vitest";
import useAnecdoteStore, { useAnecdoteActions, useAnecdotes } from "../store";
import anecdoteService from "../services/anecdotes";
import AnecdoteList from "../components/AnecdoteList";
import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
  within,
} from "@testing-library/react";
vi.mock("../services/anecdotes", () => ({
  default: {
    getAll: vi.fn(),
    create: vi.fn(),
    vote: vi.fn(),
    remove: vi.fn(),
  },
}));

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: "" });
  vi.clearAllMocks();
});

describe("useAnecdotesActions", () => {
  it("initialize loads anecdotes from service", async () => {
    const mockAnecdotes = [{ id: 1, content: "Test", votes: 0 }];
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes);

    const { result } = renderHook(() => useAnecdoteActions());

    await act(async () => {
      await result.current.initialize();
    });

    const { result: anecdotesResult } = renderHook(() => useAnecdotes());
    expect(anecdotesResult.current).toEqual(mockAnecdotes);
  });

  it("the component displaying anecdotes sorted by votes", async () => {
    const mockAnecdotes = [
      { id: 1, content: "first test", votes: 3 },
      { id: 2, content: "second test", votes: 8 },
      { id: 3, content: "third test", votes: 1 },
    ];
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes);

    const { result } = renderHook(() => useAnecdoteActions());

    await act(async () => {
      await result.current.initialize();
    });

    render(<AnecdoteList />);

    const items = screen.getAllByRole("listitem");
    const texts = items.map((el) => el.textContent ?? "");

    expect(texts[0]).toContain("second test");
    expect(texts[1]).toContain("first test");
    expect(texts[2]).toContain("third test");
  });

  it("voting increases the number of votes for an anecdote.", async () => {
    const anecdotes = [
      { id: 1, content: "first test", votes: 3 },
      { id: 2, content: "second test", votes: 8 },
      { id: 3, content: "third test", votes: 1 },
    ];

    anecdoteService.vote.mockResolvedValue({
      id: 2,
      content: "second test",
      votes: 9,
    });

    useAnecdoteStore.setState({ anecdotes });
    render(<AnecdoteList />);

    const item = screen.getAllByRole("listitem")[0];
    const voteBtn = within(item).getByRole("button", { name: "vote" });

    fireEvent.click(voteBtn);

    expect(await within(item).findByText(/9/)).toBeDefined();
  });
});

describe("useAnecdotesFilter", () => {
  const anecdotes = [
    { id: 1, content: "first test", votes: 3 },
    { id: 2, content: "second test", votes: 8 },
    { id: 3, content: "third test", votes: 1 },
  ];

  beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes });
  });

  it("returns all anecdotes if there is no filter", () => {
    const { result } = renderHook(() => useAnecdotes());
    expect(result.current).toHaveLength(3);
  });
  it("content filter", () => {
    useAnecdoteStore.setState({ anecdotes, filter: "second" });

    const { result } = renderHook(() => useAnecdotes());
    expect(result.current).toEqual([anecdotes[1]]);
  });
});
