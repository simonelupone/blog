import { type CollectionEntry, getCollection } from "astro:content";

/**
 * * returns all blog posts, filtered for drafts, sorted by date, and future posts removed
 * use like `const posts = await getAllPosts();`
 */
export async function getAllPosts(): Promise<CollectionEntry<"blog">[]> {
	const posts = await getCollection("blog", ({ data }) => {
		// filter out scheduled posts
		return data.date <= new Date();
	});

	// filter out future posts and sort by date
	const formattedPosts: CollectionEntry<"blog">[] = formatPosts(posts, {
		filterOutFuturePosts: true,
		sortByDate: true,
		limit: undefined,
	});

	return formattedPosts;
}


/**
 * * returns all blog posts in a formatted array
 * @param posts: CollectionEntry<"blog">[] - array of posts, unformatted
 * note: this has an optional options object, params below
 * @param filterOutFuturePosts: boolean - if true, filters out future posts
 * @param sortByDate: boolean - if true, sorts posts by date
 * @param limit: number - if number is passed, limits the number of posts returned
 */
interface FormatPostsOptions {
  filterOutFuturePosts?: boolean;
  sortByDate?: boolean;
  limit?: number;
}

export function formatPosts(
  posts: CollectionEntry<"blog">[],
  {
    filterOutFuturePosts = true,
    sortByDate = true,
    limit = undefined,
  }: FormatPostsOptions = {}
): CollectionEntry<"blog">[] {
  const filteredPosts = posts.reduce((acc: CollectionEntry<"blog">[], post) => {
    const { date } = post.data;

    // filterOutFuturePosts if true
    if (filterOutFuturePosts && new Date(date) > new Date()) return acc;

    // add post to acc
    acc.push(post);

    return acc;
  }, []);

  // now we have filteredPosts
  // sortByDate or randomize
  if (sortByDate) {
    filteredPosts.sort(
      (a: CollectionEntry<"blog">, b: CollectionEntry<"blog">) =>
        new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
    );
  } else {
    filteredPosts.sort(() => Math.random() - 0.5);
  }

  // limit if number is passed
  if (typeof limit === "number") {
    return filteredPosts.slice(0, limit);
  }
  return filteredPosts;
}
