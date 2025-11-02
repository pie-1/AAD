import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useRevalidator, useRouteLoaderData } from 'react-router'
import ImageUpload from '../../../components/ImageUpload'
import Input from '../../../components/Input'
import MultiSelect from '../../../components/MultiSelect'
import Select from '../../../components/Select'
import { createItem } from '../api/createItem'
import { uploadImages } from '../api/uploadImages'

export default function CreatePage() {
  const revalidator = useRevalidator()
  const navigate = useNavigate()
  const { profile } = useRouteLoaderData('root') || {} // load logged-in user profile
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      category: '',
      condition: '',
      image_urls: [],
      tags: [],
      listingType: '', // 'sell' or 'rent'
      price: '',
    },
  })

  const listingType = watch('listingType')

  const validator = {
    title: {
      required: 'Title is required!',
      minLength: {
        value: 3,
        message: 'Title must have at least 3 characters.',
      },
    },
    category: {
      required: 'Category is required!',
    },
    condition: {
      required: 'Condition is required!',
    },
    listingType: {
      required: 'Listing type is required!',
    },
    price: {
      required: 'Price is required!',
      pattern: {
        value: /^\d+(\.\d{1,2})?$/,
        message: 'Please enter a valid price (e.g., 100 or 100.50)',
      },
    },
  }

  const [formMessage, setFormMessage] = useState({ success: null, message: '' })
  const [opened, setOpened] = useState(null)

  // Watch form values for debugging
  // const watchedValues = watch()
  // console.log('Current form values:', watchedValues)

  // send user to login page if not logged in
  useEffect(() => {
    if (!profile) {
      navigate('/login')
    }
  }, [profile, navigate])

  const onSubmit = async (data) => {
    try {
      // console.log('Form data received:', data)
      let imageUrls = []

      // Upload images first if any are selected
      if (data.image_urls && data.image_urls.length > 0) {
        // console.log('Uploading images:', data.image_urls)
        const uploadResult = await uploadImages(data.image_urls)
        imageUrls = uploadResult.image_urls
        // console.log('Upload result:', imageUrls)
      }
      else {
        // console.log('No images to upload')
      }

      // Create item with uploaded image URLs and new fields
      const itemData = {
        ...data,
        image_urls: imageUrls,
        tags: data.tags,
        listing_type: data.listingType,
        price: parseFloat(data.price),
      }
      // console.log('Creating item with data:', itemData)

      const createItemConfig = await createItem(itemData)

      if (createItemConfig.status !== 201) {
        console.error('Create item failed:', createItemConfig)
        console.error('Response data:', createItemConfig.response?.data)
        throw new Error(createItemConfig.response?.data ? JSON.stringify(createItemConfig.response.data) : createItemConfig.request.responseText)
      }

      reset()
      setFormMessage({ success: true, message: 'Item created successfully.' })
      revalidator.revalidate()

      // Navigate to home page after successful creation
      setTimeout(() => {
        navigate('/')
      }, 1500) // delay
    }
    catch (err) {
      console.error('Error creating item:', err)
      setFormMessage({ success: false, message: err.message })
    }
  }

  return (
    <div>
      <div className="flex flex-col justify-center items-center py-30">
        <div className="flex flex-col justify-center items-center gap-1 mb-4 w-[400px] text-center">
          <h1 className="font-display-2xl">
            Create a new
            <i className="text-lavender-500">Item</i>
          </h1>
          <p>
            Once you've listed an item, it will be available for anyone to
            checkout.
          </p>
        </div>
        <div className="w-[360px]">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-2"
          >
            <Input
              label="Title"
              register={register}
              name="title"
              type="text"
              error={errors.title}
              rules={validator.title}
            />

            <Input
              label="Description"
              register={register}
              name="description"
              type="text"
              error={errors.description}
              rules={validator.description}
            />

            <Select
              label="Category"
              options={[
                'books',
                'games', 
                'tools',
                'outdoors'
              ]}
              name="category"
              opened={opened}
              setOpened={setOpened}
              register={register}
              setValue={setValue}
              error={errors.category}
              rules={validator.category}
            />

            <Select
              label="Condition"
              options={[
                'New',
                'Used'
              ]}
              name="condition"
              opened={opened}
              setOpened={setOpened}
              register={register}
              setValue={setValue}
              error={errors.condition}
              rules={validator.condition}
            />

            {/* New Listing Type Field */}
            <Select
              label="Listing Type"
              options={[
                'Sell',
                'Rent'
              ]}
              name="listingType"
              opened={opened}
              setOpened={setOpened}
              register={register}
              setValue={setValue}
              error={errors.listingType}
              rules={validator.listingType}
              info="Choose whether you want to sell or rent this item"
            />

            {/* Price Field */}
            <Input
              label={`Price (₹) ${listingType === 'Rent' ? '- per day' : ''}`}
              register={register}
              name="price"
              type="number"
              step="0.01"
              min="0"
              error={errors.price}
              rules={validator.price}
              info={listingType === 'Rent' ? 'Enter daily rental price' : 'Enter selling price'}
            />

            <ImageUpload
              label="Images"
              name="image_urls"
              register={register}
              setValue={setValue}
              error={errors.image_urls}
              rules={validator.image_urls}
            />

            <MultiSelect
              label="Tags"
              options={[
                'featured',
                'popular',
                'rare',
                'vintage',
                'educational',
                'entertainment',
                'professional',
                'beginner-friendly',
                'advanced',
                'collectible',
                'handmade',
                'eco-friendly',
                'brand-new',
                'limited-edition',
                'seasonal',
                'trending',
                'bestseller',
                'classic',
                'modern',
                'diy',
                'creative',
                'practical',
                'hobby',
                'exercise',
                'learning',
                'programming',
                'python',
                'javascript',
                'books',
                'fiction',
                'non-fiction',
                'textbook',
                'manual',
                'guide'
              ]}
              name="tags"
              opened={opened}
              setOpened={setOpened}
              register={register}
              setValue={setValue}
              error={errors.tags}
              rules={validator.tags}
            />

            {formMessage && (
              <p
                className={formMessage.success ? 'text-green-600' : 'text-red'}
              >
                {formMessage.message}
              </p>
            )}

            <input
              type="submit"
              className="bg-lavender-500 text-white rounded-xl w-full py-3 mt-5 cursor-pointer"
              value="Create"
            />
          </form>
        </div>
      </div>
    </div>
  )
}
