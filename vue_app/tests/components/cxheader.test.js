import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount, RouterLinkStub } from '@vue/test-utils';
import Header from '@/components/CxHeader.vue';

// 1. addint mock functions
const mockPush = vi.fn();
const mockReplace = vi.fn();
const mockToggleSidebar = vi.fn();
const mockOpenModal = vi.fn();

// Mutable objects taaki alag-alag tests mein value badal sakein
let mockRoute = { path: '/', query: {} };
let mockIsLoggedIn = false;

// 2. vue-router ko mock karna
vi.mock('vue-router', () => ({
  useRoute: () => mockRoute,
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
  }),
}));

// 3. Pinia stores ko mock karna
vi.mock('@/store/auth', () => ({
  useAuthStore: () => ({
    get isLoggedIn() {
      return mockIsLoggedIn;
    },
  }),
}));

vi.mock('@/store/cms', () => ({
  useCmsStore: () => ({
    getNameAndIdOfCats: () => [
      { catPageId: '1', catPageName: 'Phones' },
      { catPageId: '2', catPageName: 'Gaming' },
    ],
  }),
}));

vi.mock('@/store/componentController', () => ({
  useComponentController: () => ({
    toggleSidebar: mockToggleSidebar,
    openModal: mockOpenModal,
  }),
}));

// Helper function taaki har test mein mount ka code repeat na ho
function mountHeader() {
  return mount(Header, {
    global: {
      stubs: {
        RouterLink: RouterLinkStub, // RouterLink ko simple fake link banata hai
        AppIcon: true,              // AppIcon ko simple stub kar deta hai
      },
    },
  });
}

describe('Header.vue', () => {
  beforeEach(() => {
    // Har test se pehle saare mocks aur values reset karna
    vi.clearAllMocks();
    mockRoute = { path: '/', query: {} };
    mockIsLoggedIn = false;
  });

  it('renders category navigation links from CMS store', () => {
    const wrapper = mountHeader();

    expect(wrapper.text()).toContain('Home');
    expect(wrapper.text()).toContain('Phones');
    expect(wrapper.text()).toContain('Gaming');
  });

  it('calls toggleSidebar when Menu button is clicked', async () => {
    const wrapper = mountHeader();

    const menuBtn = wrapper.findAll('button').find((b) => b.text().includes('Menu'));
    await menuBtn.trigger('click');

    expect(mockToggleSidebar).toHaveBeenCalledTimes(1);
  });

  it('opens login modal when Account button is clicked and user is logged out', async () => {
    mockIsLoggedIn = false;
    const wrapper = mountHeader();

    const accountBtn = wrapper.findAll('button').find((b) => b.text().includes('Account'));
    await accountBtn.trigger('click');

    expect(mockOpenModal).toHaveBeenCalledTimes(1);
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('navigates to account page when Account button is clicked and user is logged in', async () => {
    mockIsLoggedIn = true;
    const wrapper = mountHeader();

    const accountBtn = wrapper.findAll('button').find((b) => b.text().includes('Account'));
    await accountBtn.trigger('click');

    expect(mockPush).toHaveBeenCalledWith('/user/account?tab=address');
    expect(mockOpenModal).not.toHaveBeenCalled();
  });

  it('does not navigate when search input is empty or only spaces', async () => {
    const wrapper = mountHeader();

    await wrapper.find('input[type="search"]').setValue('   ');
    await wrapper.find('form').trigger('submit');

    expect(mockPush).not.toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it('uses router.push when searching from a page other than /search', async () => {
    mockRoute = { path: '/', query: {} };
    const wrapper = mountHeader();

    await wrapper.find('input[type="search"]').setValue(' iPhone 15 ');
    await wrapper.find('form').trigger('submit');

    expect(mockPush).toHaveBeenCalledWith({
      path: '/search',
      query: { stext: 'iPhone 15' },
    });
  });

  it('uses router.replace and preserves existing query when already on /search', async () => {
    mockRoute = { path: '/search', query: { sort: 'price', stext: 'old' } };
    const wrapper = mountHeader();

    await wrapper.find('input[type="search"]').setValue('PS5');
    await wrapper.find('form').trigger('submit');

    expect(mockReplace).toHaveBeenCalledWith({
      query: {
        sort: 'price',
        stext: 'PS5',
      },
    });
  });
});